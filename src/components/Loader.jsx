import React from 'react';
import { motion } from 'framer-motion';

const Loader = () => {
  return (
    <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
      <div className="relative">
        {/* Neural network animation */}
        <svg width="120" height="120" viewBox="0 0 120 120" className="opacity-20">
          <motion.circle cx="20" cy="20" r="4" fill="#1167f1" 
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0 }}
          />
          <motion.circle cx="60" cy="20" r="4" fill="#1167f1" 
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
          />
          <motion.circle cx="100" cy="20" r="4" fill="#1167f1" 
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
          />
          
          <motion.circle cx="20" cy="60" r="4" fill="#1167f1" 
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
          />
          <motion.circle cx="60" cy="60" r="4" fill="#1167f1" 
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          />
          <motion.circle cx="100" cy="60" r="4" fill="#1167f1" 
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.7 }}
          />
          
          <motion.circle cx="20" cy="100" r="4" fill="#1167f1" 
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          />
          <motion.circle cx="60" cy="100" r="4" fill="#1167f1" 
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.7 }}
          />
          <motion.circle cx="100" cy="100" r="4" fill="#1167f1" 
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.9 }}
          />
          
          {/* Connection lines */}
          <motion.line x1="20" y1="20" x2="60" y2="20" stroke="#1167f1" strokeWidth="1"
            animate={{ opacity: [0.1, 0.5, 0.1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.1 }}
          />
          <motion.line x1="60" y1="20" x2="100" y2="20" stroke="#1167f1" strokeWidth="1"
            animate={{ opacity: [0.1, 0.5, 0.1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
          />
          
          {/* More connection lines - vertical and diagonal */}
          <motion.line x1="20" y1="20" x2="20" y2="60" stroke="#1167f1" strokeWidth="1"
            animate={{ opacity: [0.1, 0.5, 0.1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
          />
          <motion.line x1="20" y1="20" x2="60" y2="60" stroke="#1167f1" strokeWidth="1"
            animate={{ opacity: [0.1, 0.5, 0.1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
          />
          
          {/* Additional connections */}
          <motion.line x1="60" y1="20" x2="60" y2="60" stroke="#1167f1" strokeWidth="1"
            animate={{ opacity: [0.1, 0.5, 0.1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
          />
          <motion.line x1="60" y1="20" x2="100" y2="60" stroke="#1167f1" strokeWidth="1"
            animate={{ opacity: [0.1, 0.5, 0.1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          />
          
          {/* More connections throughout the grid */}
          <motion.line x1="20" y1="60" x2="60" y2="60" stroke="#1167f1" strokeWidth="1"
            animate={{ opacity: [0.1, 0.5, 0.1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
          />
          <motion.line x1="60" y1="60" x2="100" y2="60" stroke="#1167f1" strokeWidth="1"
            animate={{ opacity: [0.1, 0.5, 0.1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
          />
          
          <motion.line x1="20" y1="60" x2="20" y2="100" stroke="#1167f1" strokeWidth="1"
            animate={{ opacity: [0.1, 0.5, 0.1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
          />
          <motion.line x1="20" y1="60" x2="60" y2="100" stroke="#1167f1" strokeWidth="1"
            animate={{ opacity: [0.1, 0.5, 0.1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
          />
        </svg>
        
        {/* Logo animation */}
        <motion.div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="text-2xl font-bold text-primary-700">
            Neuro<span className="text-primary-500">lytix</span>
          </div>
        </motion.div>
      </div>
      
      {/* Loading text */}
      <motion.p 
        className="absolute bottom-10 text-primary-600"
        animate={{ 
          opacity: [0, 1, 0],
        }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        Loading...
      </motion.p>
    </div>
  );
};

export default Loader;
