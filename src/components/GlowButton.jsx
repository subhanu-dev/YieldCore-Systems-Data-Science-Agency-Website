import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

/**
 * GlowButton - Advanced button component with dynamic glow, magnetic
 * attraction, and morphing effects
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Button content
 * @param {string} props.to - Link destination (optional)
 * @param {string} props.href - External link (optional)
 * @param {Function} props.onClick - Click handler (optional)
 * @param {string} props.glowColor - Glow effect color
 * @param {boolean} props.magnetic - Enable magnetic effect
 * @param {boolean} props.morphing - Enable shape morphing on hover
 * @param {string} props.variant - Button style variant
 * @param {string} props.size - Button size
 * @param {string} props.className - Additional CSS classes
 */
const GlowButton = ({ 
  children, 
  to, 
  href, 
  onClick, 
  glowColor = "#1ee8a1",
  magnetic = true,
  morphing = true,
  variant = "primary",
  size = "md",
  className = "",
  ...props 
}) => {
  const buttonRef = useRef(null);
  const glowRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [buttonPosition, setButtonPosition] = useState({ x: 0, y: 0 });
  
  // RGB values from the glowColor hex
  const getRGBValues = () => {
    const hex = glowColor.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    return { r, g, b };
  };
  
  const rgb = getRGBValues();
  
  // Base styles based on variant
  const getBaseStyles = () => {
    switch(variant) {
      case 'primary':
        return `bg-gradient-to-r from-[${glowColor}] to-[#4dabf7] text-white`;
      case 'secondary':
        return `bg-white text-black border-2 border-[${glowColor}]`;
      case 'outline':
        return `bg-transparent border-2 border-[${glowColor}] text-[${glowColor}]`;
      case 'ghost':
        return `bg-transparent text-[${glowColor}]`;
      default:
        return `bg-[${glowColor}] text-white`;
    }
  };
  
  // Size styles
  const getSizeStyles = () => {
    switch(size) {
      case 'sm':
        return 'text-sm py-2 px-4';
      case 'lg':
        return 'text-lg py-3 px-8';
      case 'xl':
        return 'text-xl py-4 px-10';
      default: // md
        return 'py-2.5 px-6';
    }
  };
  
  // Handle magnetic effect
  useEffect(() => {
    if (!magnetic || !buttonRef.current) return;
    
    const button = buttonRef.current;
    let bounds;
    
    const resetPosition = () => {
      if (button) {
        button.style.transform = `translate(0px, 0px)`;
        setButtonPosition({ x: 0, y: 0 });
      }
    };
    
    const handleMouseMove = (e) => {
      if (!isHovered || !button) return;
      
      if (!bounds) bounds = button.getBoundingClientRect();
      
      const centerX = bounds.left + bounds.width / 2;
      const centerY = bounds.top + bounds.height / 2;
      
      const moveX = (e.clientX - centerX) * 0.3;
      const moveY = (e.clientY - centerY) * 0.3;
      
      setMousePosition({ 
        x: (e.clientX - bounds.left) / bounds.width * 100, 
        y: (e.clientY - bounds.top) / bounds.height * 100 
      });
      
      button.style.transform = `translate(${moveX}px, ${moveY}px)`;
      setButtonPosition({ x: moveX, y: moveY });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      resetPosition();
    };
  }, [isHovered, magnetic]);
  
  // Button variants for framer motion
  const buttonVariants = {
    initial: { 
      scale: 1,
      borderRadius: morphing ? '0.5rem' : '0.5rem' 
    },
    hover: { 
      scale: 1.05,
      borderRadius: morphing ? '1rem 0.5rem 1rem 0.5rem' : '0.5rem'
    },
    tap: { 
      scale: 0.98,
      borderRadius: morphing ? '0.5rem 1rem 0.5rem 1rem' : '0.5rem'
    }
  };
  
  // Determine component type based on props
  const ButtonComponent = ({ children, ...rest }) => {
    if (to) {
      return <Link to={to} {...rest}>{children}</Link>;
    } else if (href) {
      return <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>;
    } else {
      return <button type="button" {...rest}>{children}</button>;
    }
  };
  
  const baseStyles = getBaseStyles();
  const sizeStyles = getSizeStyles();
  
  return (
    <motion.div
      ref={buttonRef}
      className="relative inline-block"
      variants={buttonVariants}
      initial="initial"
      whileHover="hover"
      whileTap="tap"
      transition={{ type: 'spring', stiffness: 500, damping: 20 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => {
        setIsHovered(false);
        if (buttonRef.current) {
          buttonRef.current.style.transform = `translate(0px, 0px)`;
        }
      }}
      {...props}
    >
      <ButtonComponent 
        className={`relative block overflow-hidden font-medium ${baseStyles} ${sizeStyles} rounded-lg transition-colors duration-200 ${className}`}
        onClick={onClick}
      >
        {/* Glow effect */}
        <div 
          ref={glowRef}
          className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 pointer-events-none"
          style={{
            opacity: isHovered ? 0.8 : 0,
            background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.8) 0%, rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0) 70%)`,
            transform: `translate(${-buttonPosition.x * 0.1}px, ${-buttonPosition.y * 0.1}px)`,
          }}
        />
        
        {/* Highlight effect */}
        <div 
          className="absolute inset-0 opacity-0 transition-opacity duration-300 pointer-events-none"
          style={{
            opacity: isHovered ? 0.2 : 0,
            background: "linear-gradient(to right, transparent, rgba(255, 255, 255, 0.3), transparent)",
            top: 0,
            bottom: 0,
            left: -100,
            right: -100,
            transform: isHovered ? "translateX(100px)" : "translateX(-100px)",
            transition: "transform 0.6s ease",
          }}
        />
        
        {/* Button content */}
        <span className="relative z-10 flex items-center justify-center">
          {children}
        </span>
      </ButtonComponent>
      
      {/* Border glow effect */}
      <motion.span 
        className="absolute inset-0 -z-10 rounded-lg opacity-0 pointer-events-none" 
        style={{ 
          boxShadow: `0 0 15px 2px ${glowColor}`,
        }}
        animate={{
          opacity: isHovered ? [0, 0.5, 0.2] : 0
        }}
        transition={{
          duration: 2,
          repeat: isHovered ? Infinity : 0,
          repeatType: 'reverse'
        }}
      />
    </motion.div>
  );
};

export default GlowButton;