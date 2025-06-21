import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { processButtonChildren } from '../utils/buttonUtils';

/**
 * Button - Animated button component with proper arrow positioning
 * 
 * @param {Object} props
 * @param {String} props.href - Link destination
 * @param {String} props.variant - Button style variant ('primary', 'outline', 'text')
 * @param {String} props.size - Button size ('sm', 'md', 'lg')
 * @param {Boolean} props.fullWidth - Whether button should take full width
 * @param {Function} props.onClick - Click handler function
 * @param {String} props.className - Additional CSS classes
 * @param {React.ReactNode} props.children - Button content
 */
const Button = ({ 
  href, 
  variant = 'primary', 
  size = 'md',
  fullWidth = false,
  onClick,
  className = '',
  children,
  ...props 
}) => {
  // Determine button styles based on variant
  const variantStyles = {
    primary: 'bg-[#1ee8a1] hover:bg-[#19cc8f] text-black font-medium shadow-md hover:shadow-lg',
    secondary: 'bg-gray-700 hover:bg-gray-800 text-white font-medium shadow-md hover:shadow-lg',
    outline: 'bg-transparent border-2 border-white hover:bg-white/10 text-white font-medium',
    text: 'bg-transparent text-[#1ee8a1] hover:underline font-medium',
  };
  
  // Determine button size
  const sizeStyles = {
    sm: 'text-xs px-3 py-1.5 rounded-lg',
    md: 'text-sm px-5 py-2.5 rounded-lg',
    lg: 'text-base px-6 py-3 rounded-xl',
  };
  
  // Combine all styles
  const buttonStyles = `
    ${variantStyles[variant] || variantStyles.primary}
    ${sizeStyles[size] || sizeStyles.md}
    ${fullWidth ? 'w-full' : ''}
    transition-all duration-300 ease-in-out
    inline-flex items-center justify-center
    ${className}
  `;
  
  // Animation variants
  const buttonVariants = {
    hover: { 
      scale: 1.03,
      transition: { type: 'spring', stiffness: 400, damping: 10 }
    },
    tap: { scale: 0.97 }
  };
  
  // Animation for the arrow icon (if present)
  const arrowVariants = {
    initial: { x: 0 },
    hover: { 
      x: 4,
      transition: { 
        type: 'spring',
        stiffness: 300,
        damping: 10
      }
    }
  };
  
  // Process children to properly handle arrow spacing using utility function
  const processedChildren = processButtonChildren(children, arrowVariants);
  
  // Return link or button
  if (href) {
    return (
      <motion.div
        whileHover="hover"
        whileTap="tap"
        variants={buttonVariants}
        className="inline-block"
      >
        {href.startsWith('http') ? (
          <a 
            href={href} 
            className={buttonStyles}
            target="_blank"
            rel="noopener noreferrer"
            {...props}
          >
            {processedChildren}
          </a>
        ) : (
          <Link 
            to={href} 
            className={buttonStyles}
            {...props}
          >
            {processedChildren}
          </Link>
        )}
      </motion.div>
    );
  }
  
  return (
    <motion.button
      whileHover="hover"
      whileTap="tap"
      variants={buttonVariants}
      className={buttonStyles}
      onClick={onClick}
      {...props}
    >
      {processedChildren}
    </motion.button>
  );
};

export default Button;

