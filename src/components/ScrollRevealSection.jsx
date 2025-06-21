import React, { useRef, useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';

/**
 * ScrollRevealSection - Component that animates children when scrolled into view
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Content to be revealed
 * @param {string} props.effect - Animation effect (fade, slide, zoom, flip)
 * @param {string} props.direction - Direction for effects (up, down, left, right)
 * @param {number} props.duration - Animation duration in seconds
 * @param {number} props.delay - Base delay in seconds
 * @param {number} props.staggerChildren - Delay between child animations
 * @param {number} props.threshold - Viewport threshold to trigger animation
 * @param {boolean} props.once - Whether to animate only once
 * @param {string} props.className - Additional CSS classes
 */
const ScrollRevealSection = ({
  children,
  effect = "fade",
  direction = "up",
  duration = 0.6,
  delay = 0,
  staggerChildren = 0.1,
  threshold = 0.1,
  once = true,
  className = "",
  ...props
}) => {
  const controls = useAnimation();
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  
  // Define base variants for different animation effects
  const getInitialVariant = () => {
    switch(effect) {
      case "slide":
        switch(direction) {
          case "up": return { y: 100, opacity: 0 };
          case "down": return { y: -100, opacity: 0 };
          case "left": return { x: 100, opacity: 0 };
          case "right": return { x: -100, opacity: 0 };
          default: return { y: 100, opacity: 0 };
        }
      case "zoom":
        return { scale: direction === "in" ? 0.8 : 1.2, opacity: 0 };
      case "flip":
        return { 
          rotateX: direction === "vertical" ? 80 : 0,
          rotateY: direction === "horizontal" ? 80 : 0,
          opacity: 0
        };
      case "fade":
      default:
        return { opacity: 0 };
    }
  };
  
  // Create animation variants
  const containerVariants = {
    hidden: getInitialVariant(),
    visible: {
      x: 0,
      y: 0,
      scale: 1,
      rotateX: 0,
      rotateY: 0,
      opacity: 1,
      transition: {
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1], // Cubic bezier for smooth effect
        when: "beforeChildren",
        staggerChildren
      }
    }
  };
  
  // Child variants will inherit from parent but with individual delays
  const childVariants = {
    hidden: getInitialVariant(),
    visible: {
      x: 0,
      y: 0,
      scale: 1,
      rotateX: 0,
      rotateY: 0,
      opacity: 1,
      transition: {
        duration,
        ease: [0.25, 0.1, 0.25, 1]
      }
    }
  };
  
  useEffect(() => {
    // Set up intersection observer to detect when section is in viewport
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Start animation when element enters viewport
        if (entry.isIntersecting) {
          setInView(true);
          controls.start("visible");
          
          // Unobserve after animation if once is true
          if (once) {
            observer.unobserve(entry.target);
          }
        } else {
          // Reset animation when element leaves viewport, but only if once is false
          if (!once) {
            setInView(false);
            controls.start("hidden");
          }
        }
      },
      { threshold }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [controls, once, threshold]);
  
  // Function to add the MotionReveal wrapper to each child
  const addRevealToChildren = () => {
    return React.Children.map(children, (child, index) => {
      // If child is a valid element, wrap it in a motion component
      if (React.isValidElement(child)) {
        return (
          <motion.div
            className="reveal-item"
            variants={childVariants}
            custom={index}
          >
            {child}
          </motion.div>
        );
      }
      return child;
    });
  };
  
  // Return the scroll reveal container with animated children
  return (
    <motion.div
      ref={sectionRef}
      className={`scroll-reveal ${className}`}
      initial="hidden"
      animate={controls}
      variants={containerVariants}
      style={{ 
        perspective: effect === "flip" ? "1000px" : "none",
        transformStyle: effect === "flip" ? "preserve-3d" : "flat" 
      }}
      {...props}
    >
      {staggerChildren > 0 ? addRevealToChildren() : children}
    </motion.div>
  );
};

export default ScrollRevealSection;