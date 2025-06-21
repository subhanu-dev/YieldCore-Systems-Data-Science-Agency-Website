import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

/**
 * GlowButton - Animated button with glow effect and proper arrow alignment
 * 
 * @param {Object} props
 * @param {String} props.href - Link destination
 * @param {String} props.color - Glow color (hex)
 * @param {Boolean} props.fullWidth - Whether button should take full width
 * @param {Function} props.onClick - Click handler function
 * @param {String} props.className - Additional CSS classes
 * @param {React.ReactNode} props.children - Button content
 */
const GlowButton = ({ 
  href, 
  color = '#1ee8a1',
  fullWidth = false,
  onClick,
  className = '',
  children,
  ...props 
}) => {
  // Animation variants
  const buttonVariants = {
    initial: { 
      scale: 1,
      boxShadow: `0 0 0 rgba(${hexToRgb(color)}, 0.0)`
    },
    hover: { 
      scale: 1.03,
      boxShadow: `0 0 20px rgba(${hexToRgb(color)}, 0.5)`,
      transition: { type: 'spring', stiffness: 400, damping: 10 }
    },
    tap: { 
      scale: 0.97,
      boxShadow: `0 0 10px rgba(${hexToRgb(color)}, 0.5)`
    }
  };
  
  // Arrow animation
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
  
  // Check if children contains an arrow icon
  const hasArrow = React.Children.toArray(children).some(
    child => 
      React.isValidElement(child) && 
      (
        (child.props.className && typeof child.props.className === 'string' && 
          child.props.className.includes('arrow')) ||
        child.type?.name === 'FiArrowRight' ||
        child.type?.name === 'FiArrowUpRight' ||
        child.type?.displayName?.includes('Arrow')
      )
  );
  
  // Process children to properly handle arrow spacing
  const processedChildren = hasArrow ? (
    React.Children.map(children, child => {
      if (React.isValidElement(child) && 
          (
            (child.props.className && typeof child.props.className === 'string' && 
              child.props.className.includes('arrow')) ||
            child.type?.name === 'FiArrowRight' ||
            child.type?.name === 'FiArrowUpRight' ||
            child.type?.displayName?.includes('Arrow')
          )) {
        // Clone arrow element with motion properties
        return (
          <motion.span 
            className="inline-flex items-center ml-2" 
            variants={arrowVariants}
          >
            {child}
          </motion.span>
        );
      }
      return child;
    })
  ) : children;
  
  // Button styles
  const buttonStyles = `
    relative overflow-hidden
    bg-gradient-to-r from-${colorNameFromHex(color)}-500 to-${colorNameFromHex(color)}-400
    text-white font-medium
    px-6 py-3 rounded-xl
    transition-all duration-300 ease-in-out
    inline-flex items-center justify-center
    ${fullWidth ? 'w-full' : ''}
    ${className}
  `;
  
  // Return link or button
  if (href) {
    return (
      <motion.div
        initial="initial"
        whileHover="hover"
        whileTap="tap"
        variants={buttonVariants}
        className="inline-block"
        style={{ 
          backgroundColor: color,
          backgroundImage: `linear-gradient(to right, ${color}, ${adjustBrightness(color, 20)})`
        }}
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
      initial="initial"
      whileHover="hover"
      whileTap="tap"
      variants={buttonVariants}
      className={buttonStyles}
      onClick={onClick}
      style={{ 
        backgroundColor: color,
        backgroundImage: `linear-gradient(to right, ${color}, ${adjustBrightness(color, 20)})`
      }}
      {...props}
    >
      {processedChildren}
    </motion.button>
  );
};

// Helper function to convert hex color to RGB
function hexToRgb(hex) {
  // Remove # if present
  hex = hex.replace('#', '');
  
  // Convert shorthand (e.g. #03F) to full form (e.g. #0033FF)
  if (hex.length === 3) {
    hex = hex.split('').map(c => c + c).join('');
  }
  
  // Parse the hex values
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  
  return `${r}, ${g}, ${b}`;
}

// Helper function to adjust color brightness
function adjustBrightness(hex, percent) {
  // Remove # if present
  hex = hex.replace('#', '');
  
  // Convert shorthand (e.g. #03F) to full form (e.g. #0033FF)
  if (hex.length === 3) {
    hex = hex.split('').map(c => c + c).join('');
  }
  
  // Parse the hex values
  let r = parseInt(hex.substring(0, 2), 16);
  let g = parseInt(hex.substring(2, 4), 16);
  let b = parseInt(hex.substring(4, 6), 16);
  
  // Adjust brightness
  r = Math.max(0, Math.min(255, r + percent));
  g = Math.max(0, Math.min(255, g + percent));
  b = Math.max(0, Math.min(255, b + percent));
  
  // Convert back to hex
  return `#${(r.toString(16).padStart(2, '0'))}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

// Helper function to map hex color to tailwind color name
function colorNameFromHex(hex) {
  // Default to green if no match
  const colorMap = {
    '#1ee8a1': 'green',
    '#4dabf7': 'blue',
    '#a855f7': 'purple',
    '#f97316': 'orange',
    '#ef4444': 'red',
  };
  
  return colorMap[hex.toLowerCase()] || 'green';
}

export default GlowButton;