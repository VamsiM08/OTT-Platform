import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-vamBackground flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-vamPrimary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // Check if role is admin
  if (!user || user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default AdminRoute;
