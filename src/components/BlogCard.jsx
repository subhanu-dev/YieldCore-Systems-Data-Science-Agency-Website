import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const BlogCard = ({ post, index }) => {
  // Format date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <motion.div 
      className="bg-background rounded-lg shadow-lg overflow-hidden h-full flex flex-col group hover:shadow-xl transition-all duration-300 border border-background-200/50"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
    >
      <div className="relative overflow-hidden aspect-video">
        <img
          src={post.image} 
          alt={post.title} 
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 z-10">
          <motion.span 
            className="bg-accent text-background text-xs px-3 py-1.5 rounded-full font-medium"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {post.category}
          </motion.span>
        </div>
        
        {/* Overlay gradient on hover */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-auto">
          <span className="text-sm text-subtext mb-2 block">
            {formatDate(post.date)}
          </span>
          
          <h3 className="text-xl font-bold mb-3 text-primary group-hover:text-accent transition-colors line-clamp-2">
            <Link to={`/blog/${post.slug || post.id}`} className="block">
              {post.title}
            </Link>
          </h3>
          
          <p className="text-subtext mb-6 line-clamp-3">{post.excerpt}</p>
        </div>
        
        <Link 
          to={`/blog/${post.slug || post.id}`} 
          className="text-cta font-medium hover:text-accent flex items-center group-hover:underline"
        >
          Read article 
          <motion.span
            className="ml-1 inline-block transition-transform group-hover:translate-x-1"
            whileHover={{ x: 5 }}
          >
            →
          </motion.span>
        </Link>
      </div>
    </motion.div>
  );
};

export default BlogCard;

