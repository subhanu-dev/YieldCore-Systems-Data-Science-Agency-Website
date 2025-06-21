import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ButtonArrow from './ButtonArrow';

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
    primary: "bg-[#34C88B] border-[#34C88B] text-background hover:bg-[#34C88B]/90 hover:border-[#34C88B] shadow-sm",
    secondary: "bg-background border-[#34C88B] text-primary hover:bg-background-50 hover:border-[#34C88B] hover:text-[#34C88B]",
    outline: "bg-transparent border border-current text-[#34C88B] hover:text-[#34C88B] hover:border-[#34C88B]",
    dark: "bg-primary border-primary text-background hover:bg-card hover:border-card shadow-sm",
    light: "bg-background hover:bg-background-50 text-primary border-background-200 hover:border-[#34C88B] hover:text-[#34C88B]",
    accent: "bg-[#34C88B] border-[#34C88B] text-background hover:bg-[#34C88B]/80 shadow-sm",
    ghost: "bg-transparent hover:bg-[#34C88B]/10 text-[#34C88B] hover:text-[#34C88B]"
  };
  
  // Combine all styles
  const buttonStyles = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;
  
  // Process children to extract and handle arrow icons
  const processedChildren = React.useMemo(() => {
    const childArray = React.Children.toArray(children);
    let hasArrow = false;
    
    // Find if there's an arrow icon and remove it
    const filteredChildren = childArray.filter(child => {
      if (React.isValidElement(child) && 
          child.type && 
          ((child.type.displayName === 'FiArrowRight') || 
           (typeof child.type === 'function' && child.type.name === 'FiArrowRight') ||
           (typeof child.type === 'object' && child.type.render && 
            (child.type.render.displayName === 'FiArrowRight' || child.type.render.name === 'FiArrowRight')))) {
        hasArrow = true;
        return false;
      }
      return true;
    });
    
    return { filteredChildren, hasArrow };
  }, [children]);
  
  // Button content with potential hover effect
  const buttonContent = (
    <>
      <div className="relative z-10 flex items-center justify-center">
        <span className="inline-flex items-center">
          {processedChildren.filteredChildren}
          {processedChildren.hasArrow && (
            <ButtonArrow 
              className="ml-2" 
              size={size === 'sm' ? 14 : size === 'lg' ? 20 : 16} 
            />
          )}
        </span>
      </div>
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

