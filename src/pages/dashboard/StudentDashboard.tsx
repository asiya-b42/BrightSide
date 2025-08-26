import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Student Dashboard</h2>
      <p className="text-gray-600 mb-4">Welcome, {user?.name}. Access your learning tools below.</p>
      <div className="space-y-3">
        <Link to="/quiz" className="text-indigo-600 hover:underline">Take Quizzes</Link>
        <Link to="/eq-bot" className="text-indigo-600 hover:underline">Talk to EQ Bot</Link>
        <Link to="/debate-bot" className="text-indigo-600 hover:underline">Practice Debates</Link>
      </div>
    </div>
  );
};

export default StudentDashboard;
