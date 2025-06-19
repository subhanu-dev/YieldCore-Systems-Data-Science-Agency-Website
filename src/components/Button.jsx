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
  const baseStyles = "inline-flex items-center justify-center rounded-md font-medium focus:outline-none transition-all duration-300 relative overflow-hidden group";
  
  // Size variations
  const sizeStyles = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };
  
  // Variant styles with consistent color palette
  const variantStyles = {
    primary: "bg-cta border border-cta text-background hover:bg-accent hover:border-accent shadow-sm",
    secondary: "bg-background border border-cta text-primary hover:bg-background-50 hover:border-accent hover:text-accent",
    outline: "bg-transparent border border-current text-cta hover:text-accent hover:border-accent",
    dark: "bg-primary border border-primary text-background hover:bg-card hover:border-card shadow-sm",
    light: "bg-background hover:bg-background-50 text-primary border border-background-200 hover:border-accent hover:text-accent",
    accent: "bg-accent border border-accent text-background hover:bg-accent/80 shadow-sm",
    ghost: "bg-transparent hover:bg-cta/10 text-cta hover:text-accent"
  };
  
  // Combine all styles
  const buttonStyles = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;
  
  // Button content with potential hover effect
  const buttonContent = (
    <>
      <span className="relative z-10">{children}</span>
      {variant === 'primary' && (
        <span className="absolute inset-0 bg-accent transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"></span>
      )}
    </>
  );
  
  // Render based on whether it's a link or button
  if (to) {
    return (
      <Link to={to} className={buttonStyles} {...props}>
        {buttonContent}
      </Link>
    );
  } else if (href) {
    return (
      <a href={href} className={buttonStyles} {...props}>
        {buttonContent}
      </a>
    );
  } else {
    return (
      <button className={buttonStyles} onClick={onClick} {...props}>
        {buttonContent}
      </button>
    );
  }
};

export default Button;

