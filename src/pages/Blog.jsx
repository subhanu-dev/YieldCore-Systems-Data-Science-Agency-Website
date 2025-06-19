import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { FiSearch, FiArrowRight } from 'react-icons/fi';
import BlogCard from '../components/BlogCard';
import * as blogService from '../services/blogService';

const Blog = () => {
  const location = useLocation();
  const [searchParams, setSearchParams] = useState(new URLSearchParams(location.search));
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'All');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [blogPosts, setBlogPosts] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [isLoading, setIsLoading] = useState(true);
  
  // Load all blog posts
  useEffect(() => {
    const fetchBlogs = async () => {
      setIsLoading(true);
      
      try {
        // Get blogs from Firebase
        const allBlogs = await blogService.getAllBlogs();
        setBlogPosts(allBlogs);
        
        // Extract unique categories
        const allCategories = ['All', ...new Set(allBlogs.map(blog => blog.category).filter(Boolean))];
        setCategories(allCategories);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchBlogs();
  }, []);
  
  // Filter posts based on category and search query
  useEffect(() => {
    let filtered = [...blogPosts];
    
    if (activeCategory !== 'All') {
      filtered = filtered.filter(post => post.category === activeCategory);
    }
    
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(post => 
        post.title.toLowerCase().includes(query) || 
        post.excerpt.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query)
      );
    }
    
    setFilteredPosts(filtered);
  }, [activeCategory, searchQuery, blogPosts]);
  
  // Handle category change
  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    
    // Update URL query parameter
    const params = new URLSearchParams(location.search);
    if (category === 'All') {
      params.delete('category');
    } else {
      params.set('category', category);
    }
    
    window.history.replaceState({}, '', `${location.pathname}?${params.toString()}`);
  };

  // Handle search
  const handleSearch = (e) => {
    e.preventDefault();
    // Form is already connected to state via onChange
  };
  
  // Featured posts
  const featuredPosts = blogPosts.filter(post => post.featured);
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary to-primary-800 text-white relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary-600 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-48 -left-48 w-96 h-96 bg-primary-500 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute top-0 left-0 w-full h-full opacity-10 mix-blend-overlay">
            {/* Grid pattern */}
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" opacity="0.3" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
        </div>
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="mb-6 font-bold text-background leading-tight">Our Blog</h1>
            <p className="text-xl text-background-100 mb-8 max-w-2xl mx-auto">
              Insights, trends, and expert perspectives on data science, AI, and analytics.
            </p>
          </motion.div>
        </div>
      </section>
      
      {/* Featured Posts Section */}
      {featuredPosts.length > 0 && (
        <section className="py-16 bg-background">
          <div className="container-custom">
            <motion.h2 
              className="text-2xl font-bold mb-10 text-primary"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Featured Articles
            </motion.h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredPosts.slice(0, 2).map((post, index) => (
                <motion.div
                  key={post.id || post.slug}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="card group h-full overflow-hidden border border-background-200/50"
                >
                  <div className="flex flex-col md:flex-row h-full">
                    <div className="md:w-1/2 relative overflow-hidden">
                      <img 
                        src={post.image} 
                        alt={post.title} 
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                        style={{ minHeight: '250px', maxHeight: '100%' }}
                      />
                      
                      {/* Category badge */}
                      <div className="absolute top-4 left-4">
                        <span className="bg-accent text-background text-xs px-3 py-1.5 rounded-full font-medium">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    
                    <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center mb-4">
                          <img 
                            src={post.author.image} 
                            alt={post.author.name} 
                            className="w-8 h-8 rounded-full mr-3 ring-2 ring-primary-50"
                            onError={(e) => {
                              e.target.src = "https://dummyimage.com/100x100/6b7280/ffffff&text=Author";
                            }}
                          />
                          <span className="text-sm text-secondary-600">{post.author.name}</span>
                          <span className="mx-2 text-secondary-400">•</span>
                          <span className="text-sm text-secondary-600">{post.readTime}</span>
                        </div>
                        
                        <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">
                          <Link to={`/blog/${post.id || post.slug}`} className="block">
                            {post.title}
                          </Link>
                        </h3>
                        
                        <p className="text-secondary-600 mb-6 line-clamp-3">{post.excerpt}</p>
                      </div>
                      
                      <div>
                        <Link 
                          to={`/blog/${post.id || post.slug}`} 
                          className="inline-flex items-center text-cta font-medium hover:text-accent group"
                        >
                          Read article 
                          <FiArrowRight className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
      
      {/* Blog Listing Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Main Content */}
            <div className="lg:w-3/4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-2xl font-bold mb-6 text-primary">Latest Articles</h2>
                
                {/* Search Form (Mobile) */}
                <div className="mb-8 lg:hidden">
                  <form onSubmit={handleSearch} className="relative">
                    <input
                      type="text"
                      placeholder="Search articles..."
                      className="w-full pl-4 pr-10 py-2 border border-background-200 rounded-md focus:outline-none focus:ring-2 focus:ring-cta focus:border-transparent"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <button
                      type="submit"
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-secondary-500"
                    >
                      <FiSearch size={20} />
                    </button>
                  </form>
                </div>
                
                {/* Category Pills (Mobile) */}
                <div className="lg:hidden mb-8 overflow-x-auto flex flex-nowrap pb-2 -mx-4 px-4">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => handleCategoryChange(category)}
                      className={`whitespace-nowrap px-4 py-2 rounded-full mr-2 text-sm font-medium transition-colors ${
                        activeCategory === category
                          ? 'bg-accent text-background'
                          : 'bg-background text-secondary-700 hover:bg-background-100'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </motion.div>
              
              {/* Blog Posts Grid */}
              {isLoading ? (
                <div className="flex justify-center items-center py-20">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cta"></div>
                </div>
              ) : filteredPosts.length > 0 ? (
                <motion.div 
                  className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8"
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                >
                  {filteredPosts.map((post, index) => (
                    <BlogCard key={post.id} post={post} index={index} />
                  ))}
                </motion.div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-secondary-600 text-lg mb-2">No articles found matching your criteria.</p>
                  <button 
                    onClick={() => {
                      setActiveCategory('All');
                      setSearchQuery('');
                    }}
                    className="mt-4 text-cta font-medium hover:text-accent"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>
            
            {/* Sidebar */}
            <div className="lg:w-1/4">
              {/* Search Form */}
              <div className="hidden lg:block mb-8">
                <h3 className="text-xl font-bold mb-4 text-primary">Search</h3>
                <form onSubmit={handleSearch} className="relative">
                  <input
                    type="text"
                    placeholder="Search articles..."
                    className="w-full pl-4 pr-10 py-2 border border-background-200 rounded-md focus:outline-none focus:ring-2 focus:ring-cta focus:border-transparent"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <button
                    type="submit"
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-secondary-500"
                  >
                    <FiSearch size={20} />
                  </button>
                </form>
              </div>
              
              {/* Categories */}
              <div className="hidden lg:block mb-8">
                <h3 className="text-xl font-bold mb-4 text-primary">Categories</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => handleCategoryChange(category)}
                      className={`block w-full text-left py-2 px-3 rounded ${
                        activeCategory === category
                          ? 'bg-accent/10 text-accent font-medium'
                          : 'hover:bg-background-100 text-secondary-700'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Newsletter */}
              <div className="bg-card text-background p-6 rounded-xl mt-8">
                <h3 className="text-xl font-bold mb-2">Subscribe to Our Newsletter</h3>
                <p className="text-background-100 mb-4">
                  Get the latest insights on data science and AI delivered to your inbox.
                </p>
                <form>
                  <input 
                    type="email"
                    placeholder="Your email address"
                    className="w-full bg-primary border border-card text-background placeholder-background-300 placeholder-opacity-50 rounded p-3 mb-3 focus:outline-none focus:ring-1 focus:ring-cta"
                  />
                  <button 
                    type="submit"
                    className="w-full bg-cta text-background font-medium py-2 rounded hover:bg-accent"
                  >
                    Subscribe
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;

