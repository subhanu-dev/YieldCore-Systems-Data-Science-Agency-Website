import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from '../../utils/uuid';
import { getAllBlogs, createBlog, deleteBlog, getBlogById } from '../../services/blogService';
import { useParams, useNavigate } from 'react-router-dom';

const BlogManager = () => {
  const [blogs, setBlogs] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    category: '',
    content: '',
    author: {
      name: '',
      role: '',
    }
  });
  const { id: editingId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    // Load all blogs when component mounts
    loadBlogs();
    if (editingId) {
      loadBlogForEdit(editingId);
    }
  }, [editingId]);

  const loadBlogs = async () => {
    const allBlogs = await getAllBlogs();
    // Only show blogs created by admin (those in localStorage)
    const adminBlogs = JSON.parse(localStorage.getItem('blogs') || '[]');
    setBlogs(adminBlogs);
  };

  const loadBlogForEdit = async (id) => {
    try {
      const blog = await getBlogById(id);
      if (blog) {
        setFormData({
          title: blog.title,
          excerpt: blog.excerpt,
          category: blog.category,
          content: blog.content.find(c => c.type === 'paragraph')?.content || '',
          author: {
            name: blog.author.name,
            role: blog.author.role,
          }
        });
      }
    } catch (error) {
      console.error("Failed to load blog for editing:", error);
      navigate('/admin/dashboard');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name.startsWith('author.')) {
      const authorField = name.split('.')[1];
      setFormData({
        ...formData,
        author: {
          ...formData.author,
          [authorField]: value
        }
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const blogToSave = {
      ...formData,
      id: editingId || uuidv4(),
      date: new Date().toISOString().split('T')[0],
      readTime: `${Math.ceil(formData.content.length / 1000)} min read`,
      image: `https://dummyimage.com/600x400/0B0B0B/ffffff&text=${encodeURIComponent(formData.title.replace(/\s+/g, '+'))}`,
      content: [
        {
          type: 'paragraph',
          content: formData.content
        }
      ]
    };

    // Save blog
    await createBlog(blogToSave);

    // Reset form
    setFormData({
      title: '',
      excerpt: '',
      category: '',
      content: '',
      author: {
        name: '',
        role: '',
      }
    });
    setEditingId(null);

    // Reload blogs and navigate
    loadBlogs();
    navigate('/admin/dashboard');
  };

  const handleEdit = (blog) => {
    navigate(`/admin/edit-blog/${blog.id}`);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this blog post?')) {
      deleteBlog(id);
      loadBlogs();
    }
  };

  return (
    <div className="container mx-auto p-4">
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-2xl font-bold mb-4 text-primary">
          {editingId ? 'Edit Blog Post' : 'Create New Blog Post'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded-md"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded-md"
              required
            >
              <option value="">Select category</option>
              <option value="Artificial Intelligence">Artificial Intelligence</option>
              <option value="Big Data">Big Data</option>
              <option value="Business Intelligence">Business Intelligence</option>
              <option value="Data Engineering">Data Engineering</option>
              <option value="Machine Learning">Machine Learning</option>
              <option value="Strategy">Strategy</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Excerpt</label>
            <textarea
              name="excerpt"
              value={formData.excerpt}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded-md"
              rows="3"
              required
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded-md"
              rows="10"
              required
            ></textarea>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Author Name</label>
              <input
                type="text"
                name="author.name"
                value={formData.author.name}
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded-md"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Author Role</label>
              <input
                type="text"
                name="author.role"
                value={formData.author.role}
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded-md"
                required
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="px-4 py-2 bg-cta text-white rounded-md hover:bg-accent"
            >
              {editingId ? 'Update Blog Post' : 'Create Blog Post'}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setFormData({
                    title: '',
                    excerpt: '',
                    category: '',
                    content: '',
                    author: {
                      name: '',
                      role: '',
                    }
                  });
                  setEditingId(null);
                }}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md ml-2 hover:bg-gray-400"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4 text-primary">Your Blog Posts</h2>

        {blogs.length === 0 ? (
          <p className="text-gray-500 italic">No blog posts yet. Create your first one!</p>
        ) : (
          <div className="space-y-4">
            {blogs.map(blog => (
              <div key={blog.id} className="border-b pb-4 mb-4">
                <div className="flex justify-between">
                  <h3 className="text-lg font-semibold text-primary">{blog.title}</h3>
                  <div>
                    <button
                      onClick={() => handleEdit(blog)}
                      className="text-blue-600 hover:text-blue-800 mr-3"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(blog.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <p className="text-sm text-subtext">
                  {blog.category} • {new Date(blog.date).toLocaleDateString()}
                </p>
                <p className="mt-2 text-secondary-600">{blog.excerpt}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogManager;
