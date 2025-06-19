import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Simple client-side authentication (not secure, just for demo)
    // In production, use a proper authentication service like Auth0 or Firebase
    if (password === 'admin123') { // Change this to a more secure password
      localStorage.setItem('adminAuth', JSON.stringify({
        isAuthenticated: true,
        timestamp: new Date().getTime()
      }));
      navigate('/admin/blog-manager');
    } else {
      setError('Invalid password');
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-xl overflow-hidden">
        <div className="bg-primary p-6 text-center">
          <h2 className="text-2xl font-bold text-background">Admin Login</h2>
          <p className="text-background/70 mt-1">Yieldcore Systems Blog Management</p>
        </div>
        
        <div className="p-6">
          {error && (
            <div className="mb-4 bg-red-50 text-red-500 p-3 rounded-md text-sm">
              {error}
            </div>
          )}
          
          <form onSubmit={handleLogin}>
            <div className="mb-6">
              <label htmlFor="password" className="block text-primary font-medium mb-2">Admin Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-background-200 rounded-md focus:outline-none focus:ring-2 focus:ring-cta"
                placeholder="Enter admin password"
                required
              />
            </div>
            
            <button
              type="submit"
              className="w-full bg-cta hover:bg-accent text-white font-medium py-3 rounded-md transition-colors"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
