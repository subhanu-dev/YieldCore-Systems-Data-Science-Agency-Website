import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Button = ({ 
  children, 
  to, 
  href, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  onClick, 
  ...props 
}) => {
  // Button styling classes
  const baseClasses = 'btn';
  
  const variantClasses = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    outline: 'border border-primary-600 text-primary-600 hover:bg-primary-50 hover:border-primary-700',
    text: 'text-primary-600 hover:text-primary-700 px-2 shadow-none',
    glass: 'bg-white/20 backdrop-blur-md border border-white/20 text-white hover:bg-white/30',
  };
  
  const sizeClasses = {
    sm: 'text-sm px-4 py-2',
    md: 'px-6 py-3',
    lg: 'btn-lg',
  };
  
  const allClasses = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;
  
  // Animation properties
  const buttonAnimationProps = {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
    transition: { type: 'spring', stiffness: 400, damping: 17 }
  };
  
  if (to) {
    return (
      <motion.div {...buttonAnimationProps}>
        <Link to={to} className={allClasses} {...props}>
          {children}
        </Link>
      </motion.div>
    );
  }
  
  if (href) {
    return (
      <motion.div {...buttonAnimationProps}>
        <a href={href} className={allClasses} {...props}>
          {children}
        </a>
      </motion.div>
    );
  }
  
  return (
    <motion.button 
      className={allClasses} 
      onClick={onClick} 
      {...buttonAnimationProps}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
