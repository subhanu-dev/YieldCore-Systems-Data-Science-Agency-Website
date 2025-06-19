import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';

const AdminRoute = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // Check if admin is authenticated
    const auth = JSON.parse(localStorage.getItem('adminAuth') || '{}');
    const authenticated = auth.isAuthenticated;
    const authTimestamp = auth.timestamp || 0;
    const currentTime = new Date().getTime();
    const fourHoursInMs = 4 * 60 * 60 * 1000;
    
    setIsAuthenticated(authenticated && (currentTime - authTimestamp < fourHoursInMs));
    setIsLoading(false);
  }, []);
  
  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-background">Loading...</div>;
  }
  
  return isAuthenticated ? children : <Navigate to="/admin" />;
};

export default AdminRoute;
