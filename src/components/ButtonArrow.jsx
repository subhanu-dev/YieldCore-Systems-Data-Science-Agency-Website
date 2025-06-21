import React from 'react';
import { motion } from 'framer-motion';

/**
 * ButtonArrow - Animated arrow component for buttons
 * 
 * @param {Object} props
 * @param {String} props.className - Additional CSS classes
 * @param {String} props.color - Arrow color
 * @param {Number} props.size - Arrow size
 * @param {Number} props.strokeWidth - Arrow stroke width
 */
const ButtonArrow = ({ 
  className = '',
  color = 'currentColor',
  size = 16,
  strokeWidth = 2
}) => {
  return (
    <motion.svg 
      width={size} 
      height={size} 
      viewBox="0 0 16 16" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block ${className}`}
      initial={{ x: 0 }}
      animate={{ x: 0 }}
      whileHover={{ x: 3 }}
      transition={{ 
        type: "spring", 
        stiffness: 300, 
        damping: 10
      }}
    >
      <path 
        d="M3.5 8H12.5" 
        stroke={color} 
        strokeWidth={strokeWidth} 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M8 3.5L12.5 8L8 12.5" 
        stroke={color} 
        strokeWidth={strokeWidth} 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
    </motion.svg>
  );
};

export default ButtonArrow;