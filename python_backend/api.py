#!/usr/bin/env python3
"""
Emergency Notification API

A FastAPI server that provides an endpoint for sending emergency notifications
to contacts when a user is experiencing emotional distress.
"""

import os
import json
from typing import List, Optional, Dict
from fastapi import FastAPI, HTTPException, Body
from pydantic import BaseModel, EmailStr, Field
import uvicorn
from dotenv import load_dotenv
from email_service import send_emergency_alert
from fastapi.middleware.cors import CORSMiddleware
from fastapi import Depends
from typing import Any
from datetime import datetime

# Mongo
from motor.motor_asyncio import AsyncIOMotorClient

# ----------------------------------------------------------------------------
# Database setup
# ----------------------------------------------------------------------------
MONGO_URI = os.getenv("MONGO_URI", "mongodb://127.0.0.1:27017")
MONGO_DB = os.getenv("MONGO_DB", "brightside")

mongo_client: AsyncIOMotorClient | None = None

async def get_db():
    global mongo_client
    if mongo_client is None:
        mongo_client = AsyncIOMotorClient(MONGO_URI)
    return mongo_client[MONGO_DB]

# Load environment variables from .env file
load_dotenv()

app = FastAPI(
    title="BrightSide Emergency Notification API",
    description="API for sending emergency notifications to contacts",
    version="1.0.0"
)

# Configure CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models for API request validation
class Contact(BaseModel):
    id: str
    name: str
    email: Optional[EmailStr] = None
    relationship: str
    phone: Optional[str] = None

class User(BaseModel):
    id: str
    name: str
    email: EmailStr
    contacts: List[Contact]

# Auth/User storage models
class CreateUserRequest(BaseModel):
    email: EmailStr
    name: str
    password: str
    metadata: Optional[Dict[str, Any]] = None

class LoginEvent(BaseModel):
    userId: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    ip: Optional[str] = None
    userAgent: Optional[str] = None
    extra: Optional[Dict[str, Any]] = None

class ActivityEvent(BaseModel):
    userId: str
    type: str
    payload: Dict[str, Any]
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class EmergencyAlertRequest(BaseModel):
    user: User
    emotionScore: float = Field(..., gt=0, le=100, description="Score indicating distress level (1-100)")
    message: str
    relationships: Optional[List[str]] = None


@app.post("/api/notify/emergency", status_code=200)
async def emergency_notification(request: EmergencyAlertRequest = Body(...)):
    """
    Send emergency notifications to specified contacts.
    """
    try:
        # Convert Pydantic model to dictionary
        user_dict = request.user.dict()
        
        # Validate email addresses for each contact
        valid_contacts = []
        for contact in user_dict["contacts"]:
            if contact.get("email") and "@" in contact["email"]:
                valid_contacts.append(contact)
        
        # Update user with only valid contacts
        user_dict["contacts"] = valid_contacts
        
        if not valid_contacts:
            return {"status": "warning", "message": "No valid email addresses found in contacts"}
        
        # Call the email service function
        try:
            success = send_emergency_alert(
                user_data=user_dict,
                emotion_score=request.emotionScore,
                message=request.message,
                relationships=request.relationships
            )
        except Exception as e:
            # Log the error and return a detailed error message
            import traceback
            tb = traceback.format_exc()
            return {"status": "error", "message": f"Exception in send_emergency_alert: {str(e)}", "trace": tb}
        
        if success:
            return {"status": "success", "message": "Emergency notifications sent successfully"}
        else:
            return {"status": "error", "message": "Failed to send emergency notifications. Check backend logs and SMTP credentials."}
    
    except Exception as e:
        import traceback
        tb = traceback.format_exc()
        return {"status": "error", "message": f"Error sending notifications: {str(e)}", "trace": tb}


@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "emergency-notification-api"}

# ----------------------------------------------------------------------------
# Mongo-backed endpoints: users, logins, activity
# ----------------------------------------------------------------------------

@app.post("/api/users", status_code=201)
async def create_user(payload: CreateUserRequest, db=Depends(get_db)):
    existing = await db.users.find_one({"email": payload.email})
    if existing:
        raise HTTPException(status_code=409, detail="User already exists")
    doc = {
        "email": payload.email,
        "name": payload.name,
        # For demo, store password as hash placeholder. In production, hash/password flow.
        "password": payload.password,
        "metadata": payload.metadata or {},
        "createdAt": datetime.utcnow(),
        "updatedAt": datetime.utcnow(),
    }
    res = await db.users.insert_one(doc)
    return {"id": str(res.inserted_id), "email": payload.email, "name": payload.name}

@app.post("/api/users/{user_id}/logins", status_code=201)
async def log_login(user_id: str, event: LoginEvent, db=Depends(get_db)):
    # Basic existence check
    user = await db.users.find_one({"_id": {"$in": [event.userId, user_id]}})
    if not user:
        # fallback to email id match, but keep it simple
        pass
    doc = {
        "userId": event.userId or user_id,
        "timestamp": event.timestamp,
        "ip": event.ip,
        "userAgent": event.userAgent,
        "extra": event.extra or {},
    }
    await db.logins.insert_one(doc)
    return {"status": "ok"}

@app.post("/api/users/{user_id}/activity", status_code=201)
async def record_activity(user_id: str, evt: ActivityEvent, db=Depends(get_db)):
    doc = {
        "userId": evt.userId or user_id,
        "type": evt.type,
        "payload": evt.payload,
        "timestamp": evt.timestamp,
    }
    await db.activity.insert_one(doc)
    return {"status": "ok"}

@app.get("/api/users/{user_id}/activity")
async def list_activity(user_id: str, db=Depends(get_db)):
    cursor = db.activity.find({"userId": user_id}).sort("timestamp", -1).limit(100)
    items = []
    async for doc in cursor:
        doc["id"] = str(doc.get("_id"))
        doc.pop("_id", None)
        items.append(doc)
    return {"items": items}


if __name__ == "__main__":
    # Get port from environment variable or use default
    port = int(os.environ.get("PORT", "8000"))
    
    # Run the server
    uvicorn.run(app, host="0.0.0.0", port=port)
