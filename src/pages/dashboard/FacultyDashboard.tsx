import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const FacultyDashboard: React.FC = () => {
  const { user } = useAuth();
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Faculty Dashboard</h2>
      <p className="text-gray-600 mb-4">Welcome, {user?.name}. Access analytics, feedback, and student reports.</p>
      <div className="space-y-3">
        <Link to="/analytics" className="text-indigo-600 hover:underline">Performance Analytics</Link>
        <Link to="/settings" className="text-indigo-600 hover:underline">Academic Feedback</Link>
        <Link to="/dashboard" className="text-indigo-600 hover:underline">Student Reports</Link>
      </div>
    </div>
  );
};

export default FacultyDashboard;
