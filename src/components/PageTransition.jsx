import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';

/**
 * PageTransition - Advanced animated page transition component
 * 
 * Wraps page content with sophisticated enter/exit animations
 * that enhance the user experience when navigating between pages.
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Page content to be animated
 */
const PageTransition = ({ children }) => {
  const location = useLocation();
  const prevPathRef = useRef(location.pathname);
  const isInitialRender = useRef(true);
  
  // Determine transition direction based on navigation path
  useEffect(() => {
    if (isInitialRender.current) {
      isInitialRender.current = false;
      return;
    }
    prevPathRef.current = location.pathname;
  }, [location.pathname]);

  // Variants for page transition animations
  const pageVariants = {
    initial: {
      opacity: 0,
      y: 20,
      scale: 0.98,
    },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
        when: "beforeChildren",
        staggerChildren: 0.1,
      }
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: {
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
        when: "afterChildren",
        staggerChildren: 0.05,
        staggerDirection: -1
      }
    }
  };
  
  // Variants for elements inside the page
  const childVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, y: -10, transition: { duration: 0.3 } }
  };
  
  // Page transition overlay effect
  const overlayVariants = {
    initial: { scaleY: 1 },
    animate: { 
      scaleY: 0,
      transition: { 
        duration: 0.7, 
        ease: [0.645, 0.045, 0.355, 1.000],
        delay: 0.2
      }
    },
    exit: { 
      scaleY: 1,
      transition: { 
        duration: 0.5, 
        ease: [0.645, 0.045, 0.355, 1.000] 
      }
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial="initial"
        animate="animate"
        exit="exit"
        variants={pageVariants}
        className="relative w-full"
      >
        {/* Page transition overlay */}
        <motion.div
          className="fixed inset-0 bg-gradient-to-br from-[#1ee8a1] to-[#4dabf7] z-50 origin-top pointer-events-none"
          initial="initial"
          animate="animate"
          exit="exit"
          variants={overlayVariants}
        />
        
        {/* Page content */}
        <motion.div 
          className="page-content"
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: 1,
            transition: { 
              delay: 0.5, 
              duration: 0.5 
            } 
          }}
        >
          {React.Children.map(children, child => {
            // Apply animation to each direct child element
            if (React.isValidElement(child)) {
              return (
                <motion.div variants={childVariants}>
                  {child}
                </motion.div>
              );
            }
            return child;
          })}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PageTransition;