import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from '../../utils/uuid';
import { FiPlus, FiX, FiArrowLeft, FiSave } from 'react-icons/fi';

const BlogEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [blog, setBlog] = useState({
    title: '',
    excerpt: '',
    category: '',
    date: new Date().toISOString().split('T')[0],
    readTime: '5 min read',
    author: {
      name: '',
      role: '',
      image: 'https://randomuser.me/api/portraits/men/1.jpg'
    },
    heroImage: 'https://dummyimage.com/1200x600/0B0B0B/ffffff&text=Blog+Post+Image',
    content: [
      {
        type: 'heading',
        content: 'Introduction'
      },
      {
        type: 'paragraph',
        content: 'Start writing your blog post here...'
      }
    ],
    relatedPosts: []
  });

  useEffect(() => {
    // Check authentication
    const auth = JSON.parse(localStorage.getItem('adminAuth') || '{}');
    if (!auth.isAuthenticated) {
      navigate('/admin');
      return;
    }

    // If editing, load the blog post
    if (isEditing) {
      const blogs = JSON.parse(localStorage.getItem('blogs') || '[]');
      const existingBlog = blogs.find(blog => blog.id === id);
      if (existingBlog) {
        setBlog(existingBlog);
      } else {
        navigate('/admin/dashboard');
      }
    }
  }, [id, isEditing, navigate]);

  const handleContentChange = (index, field, value) => {
    const updatedContent = [...blog.content];
    updatedContent[index][field] = value;
    setBlog({
      ...blog,
      content: updatedContent
    });
  };

  const addContentBlock = (type) => {
    let newBlock;
    
    switch(type) {
      case 'heading':
        newBlock = { type: 'heading', content: 'New Heading' };
        break;
      case 'paragraph':
        newBlock = { type: 'paragraph', content: 'New paragraph text...' };
        break;
      case 'list':
        newBlock = { type: 'list', items: ['List item 1', 'List item 2', 'List item 3'] };
        break;
      case 'image':
        newBlock = { 
          type: 'image', 
          src: 'https://dummyimage.com/800x400/0B0B0B/ffffff&text=Image', 
          alt: 'Image description',
          caption: 'Image caption'
        };
        break;
      default:
        newBlock = { type: 'paragraph', content: '' };
    }
    
    setBlog({
      ...blog,
      content: [...blog.content, newBlock]
    });
  };

  const removeContentBlock = (index) => {
    const updatedContent = blog.content.filter((_, i) => i !== index);
    setBlog({
      ...blog,
      content: updatedContent
    });
  };

  const handleListItemChange = (contentIndex, itemIndex, value) => {
    const updatedContent = [...blog.content];
    updatedContent[contentIndex].items[itemIndex] = value;
    setBlog({
      ...blog,
      content: updatedContent
    });
  };

  const addListItem = (contentIndex) => {
    const updatedContent = [...blog.content];
    updatedContent[contentIndex].items.push('New item');
    setBlog({
      ...blog,
      content: updatedContent
    });
  };

  const removeListItem = (contentIndex, itemIndex) => {
    const updatedContent = [...blog.content];
    updatedContent[contentIndex].items = updatedContent[contentIndex].items.filter(
      (_, i) => i !== itemIndex
    );
    setBlog({
      ...blog,
      content: updatedContent
    });
  };

  const handleAuthorChange = (field, value) => {
    setBlog({
      ...blog,
      author: {
        ...blog.author,
        [field]: value
      }
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const blogs = JSON.parse(localStorage.getItem('blogs') || '[]');
    let updatedBlogs;
    
    if (isEditing) {
      // Update existing blog
      updatedBlogs = blogs.map(b => b.id === id ? { ...blog } : b);
    } else {
      // Create new blog
      const newBlog = {
        ...blog,
        id: uuidv4(),
      };
      updatedBlogs = [...blogs, newBlog];
    }
    
    localStorage.setItem('blogs', JSON.stringify(updatedBlogs));
    navigate('/admin/dashboard');
  };

  const generateImageUrl = (text) => {
    return `https://dummyimage.com/800x400/0B0B0B/ffffff&text=${encodeURIComponent(text.replace(/\s+/g, '+'))}`;
  };

  const updateHeroImage = () => {
    if (blog.title) {
      const newImageUrl = generateImageUrl(blog.title);
      setBlog({
        ...blog,
        heroImage: newImageUrl
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-primary text-background py-4 shadow-md">
        <div className="container-custom">
          <div className="flex items-center">
            <button 
              onClick={() => navigate('/admin/dashboard')}
              className="mr-4 text-background hover:text-cta"
            >
              <FiArrowLeft size={20} />
            </button>
            <h1 className="text-2xl font-bold">{isEditing ? 'Edit Blog Post' : 'Create New Blog Post'}</h1>
          </div>
        </div>
      </div>
      
      <div className="container-custom py-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Main Details */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4 text-primary">Post Details</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-primary mb-1">Title</label>
                  <input
                    type="text"
                    value={blog.title}
                    onChange={(e) => setBlog({...blog, title: e.target.value})}
                    className="w-full border border-background-200 rounded-md p-2 focus:ring-1 focus:ring-cta focus:border-cta"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-primary mb-1">Excerpt</label>
                  <textarea
                    value={blog.excerpt}
                    onChange={(e) => setBlog({...blog, excerpt: e.target.value})}
                    className="w-full border border-background-200 rounded-md p-2 focus:ring-1 focus:ring-cta focus:border-cta h-32"
                    required
                  />
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-primary mb-1">Category</label>
                  <select
                    value={blog.category}
                    onChange={(e) => setBlog({...blog, category: e.target.value})}
                    className="w-full border border-background-200 rounded-md p-2 focus:ring-1 focus:ring-cta focus:border-cta"
                    required
                  >
                    <option value="">Select a category</option>
                    <option value="Artificial Intelligence">Artificial Intelligence</option>
                    <option value="Big Data">Big Data</option>
                    <option value="Business Intelligence">Business Intelligence</option>
                    <option value="Data Engineering">Data Engineering</option>
                    <option value="Machine Learning">Machine Learning</option>
                    <option value="Strategy">Strategy</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-primary mb-1">Date</label>
                  <input
                    type="date"
                    value={blog.date}
                    onChange={(e) => setBlog({...blog, date: e.target.value})}
                    className="w-full border border-background-200 rounded-md p-2 focus:ring-1 focus:ring-cta focus:border-cta"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-primary mb-1">Read Time</label>
                  <input
                    type="text"
                    value={blog.readTime}
                    onChange={(e) => setBlog({...blog, readTime: e.target.value})}
                    className="w-full border border-background-200 rounded-md p-2 focus:ring-1 focus:ring-cta focus:border-cta"
                    placeholder="e.g. 5 min read"
                  />
                </div>
              </div>
            </div>
          </div>
          
          {/* Author Information */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4 text-primary">Author Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-primary mb-1">Name</label>
                <input
                  type="text"
                  value={blog.author.name}
                  onChange={(e) => handleAuthorChange('name', e.target.value)}
                  className="w-full border border-background-200 rounded-md p-2 focus:ring-1 focus:ring-cta focus:border-cta"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-primary mb-1">Role</label>
                <input
                  type="text"
                  value={blog.author.role}
                  onChange={(e) => handleAuthorChange('role', e.target.value)}
                  className="w-full border border-background-200 rounded-md p-2 focus:ring-1 focus:ring-cta focus:border-cta"
                />
              </div>
            </div>
          </div>
          
          {/* Hero Image */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-primary">Hero Image</h2>
              <button
                type="button"
                onClick={updateHeroImage}
                className="text-sm bg-accent text-white px-3 py-1 rounded"
              >
                Generate from Title
              </button>
            </div>
            
            <div className="mb-4">
              <input
                type="text"
                value={blog.heroImage}
                onChange={(e) => setBlog({...blog, heroImage: e.target.value})}
                className="w-full border border-background-200 rounded-md p-2 focus:ring-1 focus:ring-cta focus:border-cta mb-2"
              />
              <div className="aspect-video bg-background-50 relative overflow-hidden rounded-lg">
                <img
                  src={blog.heroImage}
                  alt="Hero"
                  className="w-full h-full object-cover object-center"
                  onError={(e) => {
                    e.target.src = "https://dummyimage.com/1200x600/0B0B0B/ffffff&text=Image+Error";
                  }}
                />
              </div>
            </div>
          </div>
          
          {/* Content Blocks */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-primary">Content Blocks</h2>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => addContentBlock('heading')}
                  className="text-sm bg-primary text-white px-3 py-1 rounded"
                >
                  Add Heading
                </button>
                <button
                  type="button"
                  onClick={() => addContentBlock('paragraph')}
                  className="text-sm bg-primary text-white px-3 py-1 rounded"
                >
                  Add Paragraph
                </button>
                <button
                  type="button"
                  onClick={() => addContentBlock('list')}
                  className="text-sm bg-primary text-white px-3 py-1 rounded"
                >
                  Add List
                </button>
                <button
                  type="button"
                  onClick={() => addContentBlock('image')}
                  className="text-sm bg-primary text-white px-3 py-1 rounded"
                >
                  Add Image
                </button>
              </div>
            </div>
            
            <div className="space-y-6">
              {blog.content.map((block, index) => (
                <div key={index} className="border border-background-200 rounded-lg p-4 relative">
                  <button
                    type="button"
                    onClick={() => removeContentBlock(index)}
                    className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                  >
                    <FiX size={18} />
                  </button>
                  
                  <div className="mb-2">
                    <span className="inline-block bg-background-100 text-subtext px-2 py-1 rounded text-xs uppercase">
                      {block.type}
                    </span>
                  </div>
                  
                  {block.type === 'heading' && (
                    <div>
                      <label className="block text-sm font-medium text-primary mb-1">Heading Text</label>
                      <input
                        type="text"
                        value={block.content}
                        onChange={(e) => handleContentChange(index, 'content', e.target.value)}
                        className="w-full border border-background-200 rounded-md p-2 focus:ring-1 focus:ring-cta focus:border-cta"
                      />
                    </div>
                  )}
                  
                  {block.type === 'paragraph' && (
                    <div>
                      <label className="block text-sm font-medium text-primary mb-1">Paragraph Text</label>
                      <textarea
                        value={block.content}
                        onChange={(e) => handleContentChange(index, 'content', e.target.value)}
                        className="w-full border border-background-200 rounded-md p-2 focus:ring-1 focus:ring-cta focus:border-cta h-40"
                      />
                    </div>
                  )}
                  
                  {block.type === 'list' && (
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="block text-sm font-medium text-primary">List Items</label>
                        <button
                          type="button"
                          onClick={() => addListItem(index)}
                          className="text-xs bg-accent text-white px-2 py-1 rounded inline-flex items-center"
                        >
                          <FiPlus size={14} className="mr-1" /> Add Item
                        </button>
                      </div>
                      
                      {block.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex items-center mb-2">
                          <input
                            type="text"
                            value={item}
                            onChange={(e) => handleListItemChange(index, itemIndex, e.target.value)}
                            className="flex-1 border border-background-200 rounded-md p-2 focus:ring-1 focus:ring-cta focus:border-cta mr-2"
                          />
                          <button
                            type="button"
                            onClick={() => removeListItem(index, itemIndex)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <FiX size={18} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {block.type === 'image' && (
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-primary mb-1">Image URL</label>
                        <input
                          type="text"
                          value={block.src}
                          onChange={(e) => handleContentChange(index, 'src', e.target.value)}
                          className="w-full border border-background-200 rounded-md p-2 focus:ring-1 focus:ring-cta focus:border-cta"
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-medium text-primary mb-1">Alt Text</label>
                          <input
                            type="text"
                            value={block.alt}
                            onChange={(e) => handleContentChange(index, 'alt', e.target.value)}
                            className="w-full border border-background-200 rounded-md p-2 focus:ring-1 focus:ring-cta focus:border-cta"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-primary mb-1">Caption</label>
                          <input
                            type="text"
                            value={block.caption}
                            onChange={(e) => handleContentChange(index, 'caption', e.target.value)}
                            className="w-full border border-background-200 rounded-md p-2 focus:ring-1 focus:ring-cta focus:border-cta"
                          />
                        </div>
                      </div>
                      
                      <div className="mt-2 bg-background-50 p-2 rounded">
                        <img
                          src={block.src}
                          alt={block.alt}
                          className="max-h-40 mx-auto object-contain"
                          onError={(e) => {
                            e.target.src = "https://dummyimage.com/800x400/0B0B0B/ffffff&text=Image+Error";
                          }}
                        />
                        {block.caption && <p className="text-center text-sm text-subtext mt-1">{block.caption}</p>}
                      </div>
                    </div>
                  )}
                </div>
              ))}
              
              {blog.content.length === 0 && (
                <div className="text-center py-8 text-subtext">
                  No content blocks yet. Add some blocks using the buttons above.
                </div>
              )}
            </div>
          </div>
          
          {/* Submit Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-cta hover:bg-accent text-background font-medium py-2 px-6 rounded-md transition-colors inline-flex items-center"
            >
              <FiSave className="mr-2" /> {isEditing ? 'Update Post' : 'Save Post'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BlogEditor;
