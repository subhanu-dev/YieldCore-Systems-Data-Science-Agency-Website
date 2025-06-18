import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const BlogCard = ({ post, index }) => {
  // Format date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // Update the image source to use dummyimage.com
  const getImageUrl = (originalUrl) => {
    if (originalUrl.includes('via.placeholder.com')) {
      // Extract the text from the original URL
      const textMatch = originalUrl.match(/text=(.+)/);
      const text = textMatch ? textMatch[1] : 'Blog+Image';
      return `https://dummyimage.com/600x400/083675/ffffff&text=${text}`;
    }
    return originalUrl;
  };

  return (
    <motion.div 
      className="card group overflow-hidden h-full flex flex-col"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="relative overflow-hidden">
        <img 
          src={getImageUrl(post.image)} 
          alt={post.title} 
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 bg-primary-600 text-white text-xs px-2 py-1 rounded">
          {post.category}
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <span className="text-sm text-secondary-600 mb-2">
          {formatDate(post.date)}
        </span>
        <h3 className="text-xl font-semibold mb-3 group-hover:text-primary-600 transition-colors">
          <Link to={`/blog/${post.slug}`}>
            {post.title}
          </Link>
        </h3>
        <p className="text-secondary-600 mb-4 flex-grow">{post.excerpt}</p>
        <Link 
          to={`/blog/${post.slug}`} 
          className="text-primary-600 font-medium hover:text-primary-700"
        >
          Read article →
        </Link>
      </div>
    </motion.div>
  );
};

export default BlogCard;
