import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * HeroImage3D - A component that creates a 3D interactive image with layered effects
 * 
 * @param {Object} props
 * @param {string} props.imageSrc - Source URL for the main image
 * @param {string} props.overlayColor - Color for the overlay gradient
 * @param {boolean} props.enableMouseTracking - Enable mouse-based 3D effect
 * @param {boolean} props.enableDataPoints - Show animated data points
 * @param {boolean} props.enableForegroundElements - Show foreground UI elements
 * @param {Array} props.dataPoints - Custom data points configuration
 * @param {React.ReactNode} props.children - Child elements to render in foreground
 */
const HeroImage3D = ({
  imageSrc = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
  overlayColor = "rgba(0, 0, 0, 0.5)",
  enableMouseTracking = true,
  enableDataPoints = true,
  enableForegroundElements = true,
  dataPoints = [],
  className = '',
  children
}) => {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const [isInView, setIsInView] = useState(false);
  
  // Default data points if none provided
  const defaultDataPoints = [
    { x: 25, y: 25, color: '#1ee8a1', size: 8 },
    { x: 75, y: 33, color: '#4dabf7', size: 6 },
    { x: 32, y: 67, color: '#1ee8a1', size: 10 },
    { x: 68, y: 72, color: '#4dabf7', size: 8 },
    { x: 50, y: 40, color: 'white', size: 5 },
  ];
  
  const points = dataPoints.length > 0 ? dataPoints : defaultDataPoints;
  
  // Track mouse movement for 3D effect
  useEffect(() => {
    if (!enableMouseTracking || !containerRef.current || !imageRef.current) return;
    
    const container = containerRef.current;
    const image = imageRef.current;
    
    let bounds;
    
    const handleMouseMove = (e) => {
      if (!bounds) bounds = container.getBoundingClientRect();
      
      const mouseX = e.clientX - bounds.left;
      const mouseY = e.clientY - bounds.top;
      
      const centerX = bounds.width / 2;
      const centerY = bounds.height / 2;
      
      // Calculate the rotation based on mouse position
      const rotateY = ((mouseX - centerX) / centerX) * 5; // -5 to +5 degrees
      const rotateX = ((mouseY - centerY) / centerY) * -5; // +5 to -5 degrees
      
      // Apply the transform to create 3D effect
      container.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      
      // Create a slight parallax effect on the image
      image.style.transform = `scale(1.1) translate(${rotateY * -3}px, ${rotateX * -3}px)`;
    };
    
    const handleMouseLeave = () => {
      // Smoothly reset the transform when mouse leaves
      container.style.transition = 'transform 0.5s ease-out';
      container.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
      
      image.style.transition = 'transform 0.5s ease-out';
      image.style.transform = 'scale(1.05) translate(0px, 0px)';
      
      // Remove the transition property after animation completes
      setTimeout(() => {
        container.style.transition = '';
        image.style.transition = '';
      }, 500);
    };
    
    const resetBounds = () => {
      bounds = container.getBoundingClientRect();
    };
    
    // Intersection observer to trigger animations when component comes into view
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          resetBounds();
        }
      },
      { threshold: 0.1 }
    );
    
    observer.observe(container);
    
    // Add event listeners
    if (enableMouseTracking) {
      container.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mouseleave', handleMouseLeave);
      window.addEventListener('resize', resetBounds);
      window.addEventListener('scroll', resetBounds);
    }
    
    return () => {
      if (enableMouseTracking) {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseleave', handleMouseLeave);
        window.removeEventListener('resize', resetBounds);
        window.removeEventListener('scroll', resetBounds);
      }
      observer.disconnect();
    };
  }, [enableMouseTracking]);
  
  return (
    <motion.div
      ref={containerRef}
      className={`relative w-full aspect-[4/3] overflow-hidden rounded-lg transform-gpu ${className}`}
      style={{
        transformStyle: 'preserve-3d',
        transformOrigin: 'center center',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Base image with scale effect */}
      <motion.div
        className="absolute inset-0 z-0 overflow-hidden"
        animate={{ 
          scale: [1, 1.05],
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut"
        }}
      >
        <motion.img
          ref={imageRef}
          src={imageSrc}
          alt="Hero image"
          className="w-full h-full object-cover"
          style={{
            transformOrigin: 'center center',
            willChange: 'transform'
          }}
          initial={{ scale: 1.2, filter: 'blur(5px)' }}
          animate={{ scale: 1.05, filter: 'blur(0px)' }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </motion.div>
      
      {/* Color overlay with gradient */}
      <motion.div
        className="absolute inset-0 z-10"
        style={{
          background: `linear-gradient(45deg, ${overlayColor} 0%, rgba(0,0,0,0.2) 100%)`,
          mixBlendMode: 'multiply',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      ></motion.div>
      
      {/* Glow effect layer */}
      <motion.div
        className="absolute inset-0 z-20 opacity-20"
        style={{
          background: 'radial-gradient(circle at 30% 30%, rgba(30, 232, 161, 0.8) 0%, rgba(30, 232, 161, 0) 70%)',
          mixBlendMode: 'screen',
        }}
        animate={{
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      ></motion.div>
      
      {/* Animated grid overlay */}
      <motion.div
        className="absolute inset-0 z-20 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
          backgroundSize: '20px 20px',
        }}
        animate={{
          backgroundPosition: ['0px 0px', '20px 20px'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      ></motion.div>
      
      {/* Animated data visualization points */}
      {enableDataPoints && isInView && (
        <div className="absolute inset-0 z-30">
          {points.map((point, index) => (
            <motion.div
              key={index}
              className="absolute rounded-full flex items-center justify-center"
              style={{
                left: `${point.x}%`,
                top: `${point.y}%`,
                width: `${point.size}px`,
                height: `${point.size}px`,
                backgroundColor: point.color,
                boxShadow: `0 0 10px ${point.color}`,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ 
                opacity: [0.6, 1, 0.6], 
                scale: [1, 1.3, 1],
                boxShadow: [
                  `0 0 5px ${point.color}`,
                  `0 0 15px ${point.color}`,
                  `0 0 5px ${point.color}`
                ]
              }}
              transition={{
                delay: index * 0.2,
                duration: 3 + index,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            />
          ))}
        </div>
      )}
      
      {/* Connection lines between data points */}
      {enableDataPoints && isInView && (
        <svg className="absolute inset-0 z-25 opacity-40 pointer-events-none" style={{ mixBlendMode: 'lighten' }}>
          {points.map((point, i) => (
            points.slice(i + 1).map((nextPoint, j) => (
              <motion.line
                key={`line-${i}-${j}`}
                x1={`${point.x}%`}
                y1={`${point.y}%`}
                x2={`${nextPoint.x}%`}
                y2={`${nextPoint.y}%`}
                stroke="rgba(30, 232, 161, 0.3)"
                strokeWidth="1"
                strokeDasharray="5,5"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ 
                  pathLength: 1, 
                  opacity: 0.3,
                }}
                transition={{
                  delay: (i + j) * 0.1 + 0.5,
                  duration: 1.5, 
                  ease: "easeInOut"
                }}
              />
            ))
          ))}
        </svg>
      )}
      
      {/* Overlay with animated gradient border */}
      <div className="absolute inset-0 z-40">
        <div className="absolute inset-0 rounded-lg overflow-hidden">
          <div className="absolute inset-[2px] rounded-lg bg-transparent z-10"></div>
          <motion.div 
            className="absolute -inset-[10px] bg-gradient-to-r from-[#1ee8a1] to-blue-500 opacity-70 blur-sm"
            animate={{ 
              rotate: [0, 360],
            }} 
            transition={{ 
              duration: 30, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          ></motion.div>
        </div>
      </div>
      
      {/* Foreground UI elements container */}
      {enableForegroundElements && (
        <div className="absolute inset-0 z-50">
          {children}
        </div>
      )}
    </motion.div>
  );
};

export default HeroImage3D;