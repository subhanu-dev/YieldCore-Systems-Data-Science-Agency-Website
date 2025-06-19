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
  // Base button styles
  const baseStyles = "inline-flex items-center justify-center border border-transparent rounded-md font-medium focus:outline-none transition-all duration-200";
  
  // Size variations
  const sizeStyles = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };
  
  // Variant styles with new color scheme
  const variantStyles = {
    primary: "bg-cta hover:bg-accent text-white shadow-md hover:shadow-lg",
    secondary: "bg-background border-2 border-cta text-primary hover:bg-background-50",
    outline: "bg-transparent border-2 border-current text-primary hover:bg-background-50",
    dark: "bg-primary hover:bg-card text-background shadow-md hover:shadow-lg"
  };
  
  // Combine all styles
  const buttonStyles = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;
  
  // Animation properties
  const buttonAnimationProps = {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
    transition: { type: 'spring', stiffness: 400, damping: 17 }
  };
  
  if (to) {
    return (
      <motion.div {...buttonAnimationProps}>
        <Link to={to} className={buttonStyles} {...props}>
          {children}
        </Link>
      </motion.div>
    );
  }
  
  if (href) {
    return (
      <motion.div {...buttonAnimationProps}>
        <a href={href} className={buttonStyles} {...props}>
          {children}
        </a>
      </motion.div>
    );
  }
  
  return (
    <motion.button 
      className={buttonStyles} 
      onClick={onClick} 
      {...buttonAnimationProps}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
