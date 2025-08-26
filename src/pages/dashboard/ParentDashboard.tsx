import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const ParentDashboard: React.FC = () => {
  const { user } = useAuth();
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Parent Dashboard</h2>
      <p className="text-gray-600 mb-4">Welcome, {user?.name}. View reports and emotional analysis for your child.</p>
      <div className="space-y-3">
        <Link to="/analytics" className="text-indigo-600 hover:underline">View Academic Feedback</Link>
        <Link to="/eq-bot" className="text-indigo-600 hover:underline">Emotional Analysis</Link>
        <Link to="/dashboard" className="text-indigo-600 hover:underline">Student Reports</Link>
      </div>
    </div>
  );
};

export default ParentDashboard;
