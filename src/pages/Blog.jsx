import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { FiSearch, FiArrowRight } from 'react-icons/fi';
import BlogCard from '../components/BlogCard';

const Blog = () => {
  const location = useLocation();
  const [searchParams, setSearchParams] = useState(new URLSearchParams(location.search));
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'All');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredPosts, setFilteredPosts] = useState([]);
  
  // Blog posts
  const blogPosts = [
    {
      id: 'ai-financial-forecasting',
      title: 'How AI is Revolutionizing Financial Forecasting',
      excerpt: 'Discover how machine learning models are providing unprecedented accuracy in financial predictions and market analysis.',
      category: 'Artificial Intelligence',
      date: '2023-11-15',
      readTime: '7 min read',
      image: 'https://dummyimage.com/600x400/083675/ffffff&text=AI+Finance',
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
      image: 'https://dummyimage.com/600x400/083675/ffffff&text=Ecommerce+Analytics',
      featured: true,
      author: {
        name: 'Michael Rodriguez',
        image: 'https://randomuser.me/api/portraits/men/2.jpg'
      }
    },
    {
      id: 'scalable-data-pipelines',
      title: 'Building Scalable Data Pipelines: Best Practices',
      excerpt: 'Learn proven approaches to designing data infrastructure that grows with your business needs.',
      category: 'Data Engineering',
      date: '2023-11-01',
      readTime: '6 min read',
      image: 'https://dummyimage.com/600x400/083675/ffffff&text=Data+Pipelines',
      featured: false,
      author: {
        name: 'Samantha Patel',
        image: 'https://randomuser.me/api/portraits/women/3.jpg'
      }
    },
    {
      id: 'machine-learning-healthcare',
      title: 'Machine Learning Applications in Modern Healthcare',
      excerpt: 'Exploring how ML is transforming diagnosis, treatment planning, and patient care management.',
      category: 'Machine Learning',
      date: '2023-10-22',
      readTime: '8 min read',
      image: 'https://dummyimage.com/600x400/083675/ffffff&text=ML+Healthcare',
      featured: false,
      author: {
        name: 'Dr. James Wilson',
        image: 'https://randomuser.me/api/portraits/men/4.jpg'
      }
    },
    {
      id: 'bi-decision-making',
      title: 'Enhancing Decision Making with Business Intelligence',
      excerpt: 'How modern BI tools are empowering executives to make data-driven strategic decisions faster.',
      category: 'Business Intelligence',
      date: '2023-10-15',
      readTime: '4 min read',
      image: 'https://dummyimage.com/600x400/083675/ffffff&text=Business+Intelligence',
      featured: false,
      author: {
        name: 'Emma Johnson',
        image: 'https://randomuser.me/api/portraits/women/5.jpg'
      }
    },
    {
      id: 'data-strategy-planning',
      title: 'Data Strategy: The Foundation of Digital Transformation',
      excerpt: 'Why a comprehensive data strategy is essential before embarking on any digital transformation initiative.',
      category: 'Strategy',
      date: '2023-10-08',
      readTime: '5 min read',
      image: 'https://dummyimage.com/600x400/083675/ffffff&text=Data+Strategy',
      featured: false,
      author: {
        name: 'Robert Chen',
        image: 'https://randomuser.me/api/portraits/men/6.jpg'
      }
    }
  ];
  
  // Categories
  const categories = ['All', 'Artificial Intelligence', 'Big Data', 'Business Intelligence', 'Data Engineering', 'Machine Learning', 'Strategy'];
  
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
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-900 to-primary-700 text-white relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary-600 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-48 -left-48 w-96 h-96 bg-primary-500 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://dummyimage.com/1920x600/000000/ffffff&text=+')] opacity-10 mix-blend-overlay"></div>
        </div>
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="mb-6 font-bold text-white leading-tight">Our Blog</h1>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Insights, trends, and expert perspectives on data science, AI, and analytics.
            </p>
          </motion.div>
        </div>
      </section>
      
      {/* Featured Posts Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <motion.h2 
            className="text-2xl font-bold mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Featured Articles
          </motion.h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <div className="card group h-full overflow-hidden">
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
                        <span className="bg-primary-600 text-white text-xs px-3 py-1.5 rounded-full font-medium">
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
                          />
                          <span className="text-sm text-secondary-600">{post.author.name}</span>
                          <span className="mx-2 text-secondary-400">•</span>
                          <span className="text-sm text-secondary-600">{post.readTime}</span>
                        </div>
                        
                        <h3 className="text-xl font-bold mb-3 group-hover:text-primary-600 transition-colors">
                          <Link to={`/blog/${post.id}`} className="block">
                            {post.title}
                          </Link>
                        </h3>
                        
                        <p className="text-secondary-600 mb-6 line-clamp-3">{post.excerpt}</p>
                      </div>
                      
                      <div>
                        <Link 
                          to={`/blog/${post.id}`} 
                          className="inline-flex items-center text-primary-600 font-medium hover:text-primary-700 group"
                        >
                          Read article 
                          <FiArrowRight className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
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
                <h2 className="text-2xl font-bold mb-6">Latest Articles</h2>
                
                {/* Search Form (Mobile) */}
                <div className="mb-8 lg:hidden">
                  <form onSubmit={handleSearch} className="relative">
                    <input
                      type="text"
                      placeholder="Search articles..."
                      className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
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
                          ? 'bg-primary-600 text-white'
                          : 'bg-white text-secondary-700 hover:bg-gray-100'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </motion.div>
              
              {/* Blog Posts Grid */}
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
                
                {filteredPosts.length === 0 && (
                  <div className="col-span-2 py-16 text-center">
                    <p className="text-secondary-600 text-lg">No articles found matching your criteria.</p>
                    <button 
                      onClick={() => {
                        setActiveCategory('All');
                        setSearchQuery('');
                      }}
                      className="mt-4 text-primary-600 font-medium hover:text-primary-700"
                    >
                      Clear filters
                    </button>
                  </div>
                )}
              </motion.div>
            </div>
            
            {/* Sidebar */}
            <div className="lg:w-1/4">
              {/* Search Form */}
              <div className="hidden lg:block mb-8">
                <h3 className="text-xl font-bold mb-4">Search</h3>
                <form onSubmit={handleSearch} className="relative">
                  <input
                    type="text"
                    placeholder="Search articles..."
                    className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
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
                <h3 className="text-xl font-bold mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => handleCategoryChange(category)}
                      className={`block w-full text-left py-2 px-3 rounded ${
                        activeCategory === category
                          ? 'bg-primary-50 text-primary-700 font-medium'
                          : 'hover:bg-gray-100 text-secondary-700'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Newsletter */}
              <div className="bg-primary-900 text-white p-6 rounded-xl mt-8">
                <h3 className="text-xl font-bold mb-2">Subscribe to Our Newsletter</h3>
                <p className="text-primary-100 mb-4">
                  Get the latest insights on data science and AI delivered to your inbox.
                </p>
                <form>
                  <input 
                    type="email"
                    placeholder="Your email address"
                    className="w-full bg-primary-800 border border-primary-700 text-white placeholder-primary-300 rounded p-3 mb-3 focus:outline-none focus:ring-1 focus:ring-primary-400"
                  />
                  <button 
                    type="submit"
                    className="w-full bg-white text-primary-900 font-medium py-2 rounded hover:bg-primary-50"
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
