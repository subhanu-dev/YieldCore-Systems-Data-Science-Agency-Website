import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiEdit, FiTrash2, FiPlus, FiLogOut } from 'react-icons/fi';

const AdminDashboard = () => {
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();
  
  useEffect(() => {
    // Check authentication
    const auth = JSON.parse(localStorage.getItem('adminAuth') || '{}');
    const isAuthenticated = auth.isAuthenticated;
    const authTimestamp = auth.timestamp || 0;
    const currentTime = new Date().getTime();
    const fourHoursInMs = 4 * 60 * 60 * 1000;
    
    // If not authenticated or auth expired, redirect to login
    if (!isAuthenticated || (currentTime - authTimestamp > fourHoursInMs)) {
      navigate('/admin');
      return;
    }
    
    // Load blogs from localStorage
    const storedBlogs = JSON.parse(localStorage.getItem('blogs') || '[]');
    setBlogs(storedBlogs);
  }, [navigate]);
  
  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    navigate('/admin');
  };
  
  const handleDeleteBlog = (id) => {
    if (window.confirm('Are you sure you want to delete this blog post?')) {
      const updatedBlogs = blogs.filter(blog => blog.id !== id);
      setBlogs(updatedBlogs);
      localStorage.setItem('blogs', JSON.stringify(updatedBlogs));
    }
  };

  return (
    <div className="min-h-screen bg-background">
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
      
      <div className="container-custom py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Manage Blog Posts</h2>
          <Link 
            to="/admin/create-blog"
            className="flex items-center bg-cta hover:bg-accent text-background py-2 px-4 rounded-md transition-colors"
          >
            <FiPlus className="mr-2" /> Add New Post
          </Link>
        </div>
        
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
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
                {blogs.length > 0 ? (
                  blogs.map((blog) => (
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
                        {blog.author.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <Link 
                          to={`/admin/edit-blog/${blog.id}`}
                          className="text-accent hover:text-accent-700 mr-4"
                        >
                          <FiEdit className="inline" />
                        </Link>
                        <button
                          onClick={() => handleDeleteBlog(blog.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <FiTrash2 className="inline" />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-4 text-center text-subtext">
                      No blog posts found. Create your first post!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
