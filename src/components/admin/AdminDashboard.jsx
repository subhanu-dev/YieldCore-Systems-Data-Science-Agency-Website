import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiHome, FiFileText, FiPlus, FiLogOut, 
  FiTrash2, FiEdit, FiEye, FiBarChart2
} from 'react-icons/fi';
import * as blogService from '../../services/blogService';

const AdminDashboard = () => {
  const [blogs, setBlogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });
  const navigate = useNavigate();
  
  // Load blogs when component mounts
  useEffect(() => {
    // Check authentication
    const auth = JSON.parse(localStorage.getItem('adminAuth') || '{}');
    const isAuthenticated = auth.isAuthenticated;
    
    if (!isAuthenticated) {
      navigate('/admin');
      return;
    }

    loadBlogs();
  }, [navigate]);

  // Load blogs from service
  const loadBlogs = async () => {
    setIsLoading(true);
    try {
      // Try to get blogs from Firebase first
      const fetchedBlogs = await blogService.getAllBlogs();
      setBlogs(fetchedBlogs);
    } catch (error) {
      console.error("Error loading blogs:", error);
      // Fallback to localStorage
      const localBlogs = blogService.getLocalBlogs();
      setBlogs(localBlogs);
      showNotification('Failed to load blogs from server, showing local data', 'warning');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle blog deletion
  const handleDeleteBlog = async (id) => {
    if (window.confirm('Are you sure you want to delete this blog post?')) {
      try {
        await blogService.deleteBlog(id);
        setBlogs(blogs.filter(blog => blog.id !== id));
        showNotification('Blog deleted successfully', 'success');
      } catch (error) {
        console.error("Error deleting blog:", error);
        showNotification('Failed to delete blog', 'error');
      }
    }
  };

  // Show notification
  const showNotification = (message, type = 'info') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: '' });
    }, 3000);
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Notification */}
      {notification.show && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg ${
            notification.type === 'success' ? 'bg-green-100 text-green-700 border-l-4 border-green-500' : 
            notification.type === 'error' ? 'bg-red-100 text-red-700 border-l-4 border-red-500' : 
            'bg-blue-100 text-blue-700 border-l-4 border-blue-500'
          }`}
        >
          {notification.message}
        </motion.div>
      )}

      {/* Header */}
      <div className="bg-primary text-background py-4 shadow-md">
        <div className="container-custom">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <button 
              onClick={handleLogout}
              className="flex items-center bg-primary-800 hover:bg-primary-700 text-background py-2 px-4 rounded-md"
            >
              <FiLogOut className="mr-2" /> Logout
            </button>
          </div>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="container-custom py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Manage Blog Posts</h2>
          <div className="flex space-x-4">
            <button
              onClick={loadBlogs}
              className="flex items-center bg-background-200 hover:bg-background-300 text-primary py-2 px-4 rounded-md transition-colors"
            >
              <FiBarChart2 className="mr-2" /> Refresh
            </button>
            <Link 
              to="/admin/create-blog"
              className="flex items-center bg-cta hover:bg-accent text-background py-2 px-4 rounded-md transition-colors"
            >
              <FiPlus className="mr-2" /> Add New Post
            </Link>
          </div>
        </div>
        
        {/* Blog List */}
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          {isLoading ? (
            <div className="py-16 text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cta mx-auto"></div>
              <p className="mt-4 text-subtext">Loading blog posts...</p>
            </div>
          ) : blogs.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-background-200">
                <thead className="bg-background-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-subtext uppercase tracking-wider">Title</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-subtext uppercase tracking-wider">Category</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-subtext uppercase tracking-wider">Date</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-subtext uppercase tracking-wider">Author</th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-subtext uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-background-200">
                  {blogs.map((blog) => (
                    <tr key={blog.id} className="hover:bg-background-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-primary">{blog.title}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-accent bg-opacity-10 text-accent">
                          {blog.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-subtext">
                        {new Date(blog.date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-subtext">
                        {blog.author?.name || 'Unknown Author'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <Link 
                          to={`/admin/edit-blog/${blog.id}`}
                          className="text-accent hover:text-accent-700 mr-4"
                        >
                          <FiEdit className="inline" />
                        </Link>
                        <Link 
                          to={`/blog/${blog.id}`}
                          className="text-primary-600 hover:text-primary-900 mr-4"
                          target="_blank"
                        >
                          <FiEye className="inline" />
                        </Link>
                        <button
                          onClick={() => handleDeleteBlog(blog.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <FiTrash2 className="inline" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="py-16 text-center">
              <p className="text-subtext mb-4">No blog posts found. Create your first post!</p>
              <Link 
                to="/admin/create-blog"
                className="inline-flex items-center bg-cta hover:bg-accent text-background py-2 px-4 rounded-md transition-colors"
              >
                <FiPlus className="mr-2" /> Create Blog Post
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
