import React from 'react';
import { motion } from 'framer-motion';

/**
 * Utility functions for button formatting and arrow positioning
 */

/**
 * Process button children to properly handle arrow icons,
 * ensuring consistent spacing and animation behavior
 * 
 * @param {React.ReactNode} children - Button content
 * @param {Object} arrowVariants - Framer Motion variants for arrow animation
 * @returns {React.ReactNode} Processed children with properly wrapped arrows
 */
export const processButtonChildren = (children, arrowVariants = {
  initial: { x: 0 },
  hover: { 
    x: 4,
    transition: { 
      type: 'spring',
      stiffness: 300,
      damping: 10
    }
  }
}) => {
  // Check if children contains an arrow icon
  const hasArrow = React.Children.toArray(children).some(
    child => 
      React.isValidElement(child) && 
      (
        // Check by className
        (child.props.className && 
          typeof child.props.className === 'string' && 
          child.props.className.includes('arrow')) ||
        // Check common icon component names
        child.type?.name === 'FiArrowRight' ||
        child.type?.name === 'FiArrowUpRight' ||
        child.type?.name === 'FiChevronRight' ||
        child.type?.displayName?.includes('Arrow') ||
        // Check SVG with arrow-like paths
        (child.type === 'svg' && 
          child.props.children?.some?.(path => 
            path.props?.d?.includes('arrow') || 
            path.props?.d?.includes('right')
          )
        )
      )
  );
  
  if (!hasArrow) return children;
  
  // Process children to properly handle arrow spacing
  return React.Children.map(children, child => {
    if (!React.isValidElement(child)) return child;
    
    const isArrow = 
      (child.props.className && 
        typeof child.props.className === 'string' && 
        child.props.className.includes('arrow')) ||
      child.type?.name === 'FiArrowRight' ||
      child.type?.name === 'FiArrowUpRight' ||
      child.type?.name === 'FiChevronRight' ||
      child.type?.displayName?.includes('Arrow') ||
      (child.type === 'svg' && 
        child.props.children?.some?.(path => 
          path.props?.d?.includes('arrow') || 
          path.props?.d?.includes('right')
        )
      );
    
    if (isArrow) {
      // Clone arrow element with motion properties
      return (
        <motion.span 
          className="inline-flex items-center justify-center ml-2" 
          variants={arrowVariants}
        >
          {child}
        </motion.span>
      );
    }
    
    return child;
  });
};

/**
 * Convert hex color to RGB format
 * 
 * @param {String} hex - Hex color code
 * @returns {String} RGB values as "r, g, b"
 */
export const hexToRgb = (hex) => {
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
};

/**
 * Adjust color brightness
 * 
 * @param {String} hex - Hex color code
 * @param {Number} percent - Percentage to adjust brightness
 * @returns {String} Adjusted hex color
 */
export const adjustBrightness = (hex, percent) => {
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
};