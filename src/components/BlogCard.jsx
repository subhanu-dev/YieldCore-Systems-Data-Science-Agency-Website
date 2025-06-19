import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ImageLoader from './ImageLoader';

const BlogCard = ({ post, index }) => {
  // Format date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <motion.div 
      className="card group h-full flex flex-col"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
    >
      <div className="relative overflow-hidden aspect-video">
        <ImageLoader
          src={post.image} 
          alt={post.title} 
          className="w-full h-full"
        />
        <div className="absolute top-4 left-4 z-10">
          <motion.span 
            className="bg-primary-600 text-white text-xs px-3 py-1.5 rounded-full font-medium"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {post.category}
          </motion.span>
        </div>
        
        {/* Overlay gradient on hover */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-auto">
          <span className="text-sm text-secondary-500 mb-2 block">
            {formatDate(post.date)}
          </span>
          
          <h3 className="text-xl font-bold mb-3 group-hover:text-primary-600 transition-colors line-clamp-2">
            <Link to={`/blog/${post.slug}`} className="block">
              {post.title}
            </Link>
          </h3>
          
          <p className="text-secondary-600 mb-6 line-clamp-3">{post.excerpt}</p>
        </div>
        
        <Link 
          to={`/blog/${post.slug}`} 
          className="text-primary-600 font-medium hover:text-primary-700 flex items-center group-hover:underline"
        >
          Read article 
          <motion.span
            className="ml-1 inline-block"
            initial={{ x: 0 }}
            whileHover={{ x: 5 }}
            transition={{ duration: 0.2 }}
          >
            →
          </motion.span>
        </Link>
      </div>
    </motion.div>
  );
};

export default BlogCard;
