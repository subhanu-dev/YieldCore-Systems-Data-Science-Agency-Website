import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import BlogCard from '../components/BlogCard';

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  
  // Blog posts data
  const blogPosts = [
    {
      id: 1,
      title: 'How AI is Revolutionizing Financial Forecasting',
      excerpt: 'Discover how machine learning models are providing unprecedented accuracy in financial predictions and market analysis.',
      category: 'Artificial Intelligence',
      date: '2023-11-15',
      image: 'https://via.placeholder.com/600x400?text=AI+Finance',
      slug: 'ai-financial-forecasting',
      readTime: '7 min read'
    },
    {
      id: 2,
      title: 'The Power of Real-time Analytics in E-commerce',
      excerpt: 'Real-time data processing enables e-commerce businesses to personalize customer experiences and optimize operations instantly.',
      category: 'Big Data',
      date: '2023-11-08',
      image: 'https://via.placeholder.com/600x400?text=Ecommerce+Analytics',
      slug: 'real-time-ecommerce-analytics',
      readTime: '5 min read'
    },
    {
      id: 3,
      title: 'Building Scalable Data Pipelines: Best Practices',
      excerpt: 'Learn proven approaches to designing data infrastructure that grows with your business needs.',
      category: 'Data Engineering',
      date: '2023-11-01',
      image: 'https://via.placeholder.com/600x400?text=Data+Pipelines',
      slug: 'scalable-data-pipelines',
      readTime: '9 min read'
    },
    {
      id: 4,
      title: 'Natural Language Processing for Customer Support',
      excerpt: 'How NLP is transforming customer service through intelligent chatbots and sentiment analysis.',
      category: 'Artificial Intelligence',
      date: '2023-10-25',
      image: 'https://via.placeholder.com/600x400?text=NLP+Customer+Support',
      slug: 'nlp-customer-support',
      readTime: '6 min read'
    },
    {
      id: 5,
      title: 'Data Visualization Techniques for Executive Dashboards',
      excerpt: 'Best practices for creating insightful, actionable executive dashboards that drive decision making.',
      category: 'Business Intelligence',
      date: '2023-10-18',
      image: 'https://via.placeholder.com/600x400?text=Data+Visualization',
      slug: 'data-visualization-executive-dashboards',
      readTime: '8 min read'
    },
    {
      id: 6,
      title: 'The Ethics of AI: Ensuring Responsible Machine Learning',
      excerpt: 'Exploring the ethical considerations and best practices for developing responsible AI systems.',
      category: 'Artificial Intelligence',
      date: '2023-10-11',
      image: 'https://via.placeholder.com/600x400?text=AI+Ethics',
      slug: 'ethics-of-ai',
      readTime: '10 min read'
    },
    {
      id: 7,
      title: 'Cloud Data Warehousing: Comparing Top Solutions',
      excerpt: 'An in-depth comparison of leading cloud data warehouse platforms for enterprise applications.',
      category: 'Data Engineering',
      date: '2023-10-04',
      image: 'https://via.placeholder.com/600x400?text=Cloud+Data+Warehouse',
      slug: 'cloud-data-warehousing-comparison',
      readTime: '12 min read'
    },
    {
      id: 8,
      title: 'Predictive Maintenance: Reducing Downtime with IoT and AI',
      excerpt: 'How predictive analytics and IoT sensors are transforming equipment maintenance across industries.',
      category: 'Machine Learning',
      date: '2023-09-27',
      image: 'https://via.placeholder.com/600x400?text=Predictive+Maintenance',
      slug: 'predictive-maintenance-iot',
      readTime: '7 min read'
    },
    {
      id: 9,
      title: 'Data Governance Framework for Regulated Industries',
      excerpt: 'Building robust data governance practices that ensure compliance while enabling innovation.',
      category: 'Strategy',
      date: '2023-09-20',
      image: 'https://via.placeholder.com/600x400?text=Data+Governance',
      slug: 'data-governance-regulated-industries',
      readTime: '9 min read'
    }
  ];

  // Extract unique categories
  const categories = ['All', ...new Set(blogPosts.map(post => post.category))];
  
  // Filter posts based on active category
  const filteredPosts = activeCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-900 to-primary-700 text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="mb-6 font-bold text-white">Blog & Insights</h1>
            <p className="text-xl text-primary-100">
              Expert perspectives on data science, AI, and analytics to help you stay ahead of the curve.
            </p>
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="container-custom">
          <div className="flex flex-wrap items-center justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-md transition-colors ${
                  activeCategory === category
                    ? 'bg-primary-600 text-white'
                    : 'hover:bg-gray-100 text-secondary-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {activeCategory === 'All' && (
        <section className="py-16 bg-gray-50">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              <div className="lg:col-span-3">
                <img 
                  src="https://via.placeholder.com/800x500?text=Featured+Post" 
                  alt="Featured post" 
                  className="w-full h-full object-cover rounded-lg shadow-lg"
                />
              </div>
              <div className="lg:col-span-2 flex flex-col justify-center">
                <span className="text-primary-600 font-medium mb-2">Featured Article</span>
                <h2 className="text-3xl font-bold mb-4">The Future of Data Science: Trends to Watch in 2024</h2>
                <p className="text-secondary-600 mb-6">
                  Explore the emerging trends that will shape the data science landscape in the coming year, from automated machine learning to synthetic data generation.
                </p>
                <div className="flex items-center mb-6">
                  <img 
                    src="https://i.pravatar.cc/40?img=12" 
                    alt="Author" 
                    className="h-10 w-10 rounded-full mr-3"
                  />
                  <div>
                    <p className="font-medium">Dr. James Wilson</p>
                    <p className="text-sm text-secondary-600">Nov 25, 2023 · 12 min read</p>
                  </div>
                </div>
                <Link 
                  to="/blog/future-data-science-trends" 
                  className="btn btn-primary inline-flex"
                >
                  Read Article
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Blog Grid */}
      <section className="section bg-white">
        <div className="container-custom">
          <h2 className="text-3xl font-bold mb-12">
            {activeCategory === 'All' ? 'Latest Articles' : `${activeCategory} Articles`}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <BlogCard key={post.id} post={post} index={index} />
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-16 flex justify-center">
            <nav className="inline-flex rounded-md shadow">
              <a href="#" className="py-2 px-4 border border-gray-300 rounded-l-md bg-white text-secondary-700 hover:bg-gray-50">
                Previous
              </a>
              <a href="#" className="py-2 px-4 border-t border-b border-gray-300 bg-white text-primary-600 font-medium">
                1
              </a>
              <a href="#" className="py-2 px-4 border-t border-b border-gray-300 bg-white text-secondary-700 hover:bg-gray-50">
                2
              </a>
              <a href="#" className="py-2 px-4 border-t border-b border-gray-300 bg-white text-secondary-700 hover:bg-gray-50">
                3
              </a>
              <span className="py-2 px-4 border-t border-b border-gray-300 bg-white text-secondary-700">...</span>
              <a href="#" className="py-2 px-4 border border-gray-300 rounded-r-md bg-white text-secondary-700 hover:bg-gray-50">
                Next
              </a>
            </nav>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
            <p className="text-lg text-secondary-600 mb-8">
              Subscribe to our newsletter to receive the latest insights on data science and AI.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="flex-grow px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
              <button 
                type="submit"
                className="btn btn-primary whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
            <p className="text-sm text-secondary-500 mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;
