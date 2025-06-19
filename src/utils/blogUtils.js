/**
 * Blog management utilities
 */

// Get all blogs (both static and from localStorage)
export const getAllBlogs = () => {
  // Default static blog posts
  const staticBlogPosts = [
    {
      id: 'ai-financial-forecasting',
      title: 'How AI is Revolutionizing Financial Forecasting',
      excerpt: 'Discover how machine learning models are providing unprecedented accuracy in financial predictions and market analysis.',
      category: 'Artificial Intelligence',
      date: '2023-11-15',
      readTime: '7 min read',
      image: 'https://dummyimage.com/600x400/0B0B0B/ffffff&text=AI+Finance',
      slug: 'ai-financial-forecasting',
      featured: true,
      author: {
        name: 'Dr. Emily Chen',
        image: 'https://randomuser.me/api/portraits/women/1.jpg'
      }
    },
    {
      id: 'real-time-ecommerce-analytics',
      title: 'The Power of Real-time Analytics in E-commerce',
      excerpt: 'Real-time data processing enables e-commerce businesses to personalize customer experiences and optimize operations instantly.',
      category: 'Big Data',
      date: '2023-11-08',
      readTime: '5 min read',
      image: 'https://dummyimage.com/600x400/0B0B0B/ffffff&text=Ecommerce+Analytics',
      slug: 'real-time-ecommerce-analytics',
      featured: true,
      author: {
        name: 'Michael Rodriguez',
        image: 'https://randomuser.me/api/portraits/men/2.jpg'
      }
    }
  ];
  
  // Get blog posts from localStorage
  const storedBlogs = JSON.parse(localStorage.getItem('blogs') || '[]');
  
  // Combine and sort by date (newest first)
  const allPosts = [...staticBlogPosts, ...storedBlogs].sort((a, b) => 
    new Date(b.date) - new Date(a.date)
  );
  
  return allPosts;
};

// Get a specific blog by ID
export const getBlogById = (id) => {
  const allBlogs = getAllBlogs();
  return allBlogs.find(blog => blog.id === id || blog.slug === id);
};

// Save a new blog or update existing one
export const saveBlog = (blog) => {
  const existingBlogs = JSON.parse(localStorage.getItem('blogs') || '[]');
  
  // Check if it's an update or new blog
  const blogIndex = existingBlogs.findIndex(b => b.id === blog.id);
  
  if (blogIndex > -1) {
    // Update existing blog
    existingBlogs[blogIndex] = blog;
  } else {
    // Add new blog
    existingBlogs.push(blog);
  }
  
  // Save to localStorage
  localStorage.setItem('blogs', JSON.stringify(existingBlogs));
  
  return blog;
};

// Delete a blog by ID
export const deleteBlog = (id) => {
  const existingBlogs = JSON.parse(localStorage.getItem('blogs') || '[]');
  const updatedBlogs = existingBlogs.filter(blog => blog.id !== id);
  localStorage.setItem('blogs', JSON.stringify(updatedBlogs));
};

// Get all unique categories from blogs
export const getAllCategories = () => {
  const blogs = getAllBlogs();
  const categories = blogs.map(blog => blog.category);
  return ['All', ...new Set(categories)];
};
