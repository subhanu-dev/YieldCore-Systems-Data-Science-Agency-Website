import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAnimations } from '../context/AnimationsContext';

/**
 * AnimatedSection - A reusable animated section component
 * @param {Object} props 
 * @param {string} props.id - Unique identifier for the section
 * @param {React.ReactNode} props.children - Child elements
 * @param {string} props.className - Additional CSS classes
 * @param {Object} props.containerVariants - Framer motion variants for container
 * @param {Object} props.itemVariants - Framer motion variants for items 
 * @param {boolean} props.enableParticles - Enable particle background
 * @param {Object} props.particleOptions - Options for particle background
 * @param {boolean} props.staggerChildren - Whether to stagger child animations
 * @param {boolean} props.enableGrid - Whether to show animated grid background
 * @param {boolean} props.enableDataFlow - Whether to show data flow background
 * @param {boolean} props.enableBlobs - Whether to show gradient blob effects
 * @param {string} props.blobColor - Color for gradient blobs
 */
const AnimatedSection = ({ 
  id,
  children,
  className = '',
  containerVariants,
  itemVariants,
  enableParticles = false,
  particleOptions = {},
  staggerChildren = true,
  enableGrid = false,
  enableDataFlow = false,
  enableBlobs = false,
  blobColor = '#1ee8a1'
}) => {
  const sectionRef = useRef(null);
  const particlesRef = useRef(null);
  
  const { 
    registerParticleContainer, 
    createIntersectionObserver 
  } = useAnimations();

  // Default animation variants
  const defaultContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerChildren ? 0.2 : 0,
        delayChildren: 0.3
      }
    }
  };

  const defaultItemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { 
        type: "spring", 
        stiffness: 100,
        damping: 10
      }
    }
  };

  // Use provided variants or defaults
  const finalContainerVariants = containerVariants || defaultContainerVariants;
  const finalItemVariants = itemVariants || defaultItemVariants;

  // Initialize animations
  useEffect(() => {
    // Create intersection observer for this section
    const cleanupObserver = createIntersectionObserver(`${id}-section`, sectionRef.current);
    
    // Initialize particles if enabled
    let cleanupParticles;
    if (enableParticles && particlesRef.current) {
      cleanupParticles = registerParticleContainer(`${id}-particles`, particlesRef.current, particleOptions);
    }
    
    return () => {
      if (cleanupObserver) cleanupObserver();
      if (cleanupParticles) cleanupParticles();
    };
  }, [id, enableParticles, particleOptions, registerParticleContainer, createIntersectionObserver]);

  return (
    <section
      ref={sectionRef}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated grid pattern */}
        {enableGrid && (
          <div className="absolute inset-0 animated-grid opacity-10"></div>
        )}
        
        {/* Dynamic particle system */}
        {enableParticles && (
          <div ref={particlesRef} className="particles-container"></div>
        )}

        {/* Data flow patterns */}
        {enableDataFlow && (
          <div className="absolute inset-0 data-flow opacity-5"></div>
        )}

        {/* Gradient blobs */}
        {enableBlobs && (
          <>
            <motion.div 
              className="absolute top-1/4 -right-48 w-96 h-96 rounded-full opacity-20 blur-[100px] animate-pulse-slow"
              style={{ backgroundColor: blobColor }}
            ></motion.div>
            <motion.div 
              className="absolute -bottom-48 -left-48 w-96 h-96 bg-gradient-to-br opacity-10 blur-[120px] animate-pulse-slow"
              style={{ 
                backgroundImage: `linear-gradient(to bottom right, ${blobColor}, #4dabf7)` 
              }}
            ></motion.div>
          </>
        )}
      </div>

      {/* Content with animations */}
      <motion.div
        className="relative z-10"
        variants={finalContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {typeof children === 'function' 
          ? children(finalItemVariants)
          : children
        }
      </motion.div>
    </section>
  );
};

// Animated component for individual items
export const AnimatedItem = ({ children, className = '', variants, delay = 0, ...props }) => {
  return (
    <motion.div
      className={className}
      variants={variants}
      transition={{ delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

// Animated badge component
export const AnimatedBadge = ({ text, className = '', variants, ...props }) => {
  return (
    <AnimatedItem 
      variants={variants}
      className={`inline-block px-3 py-1 bg-gradient-to-r from-[#1ee8a1] to-[#4dabf7] text-white rounded-full text-sm font-medium mb-4 pulse-glow ${className}`}
      whileHover={{ 
        scale: 1.05,
        boxShadow: "0 0 15px rgba(30, 232, 161, 0.5)"
      }}
      {...props}
    >
      {text}
    </AnimatedItem>
  );
};

// Animated heading with underline
export const AnimatedHeading = ({ text, className = '', variants, level = 2, ...props }) => {
  const HeadingTag = `h${level}`;
  
  return (
    <AnimatedItem variants={variants} className={`relative ${className}`} {...props}>
      <HeadingTag className={`${level === 1 ? 'text-4xl md:text-5xl lg:text-6xl' : 'text-3xl md:text-4xl'} font-bold mb-6`}>
        <span className="relative">
          {text}
          <motion.div 
            className="absolute bottom-0 left-0 h-1 bg-[#1ee8a1] rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
          ></motion.div>
        </span>
      </HeadingTag>
    </AnimatedItem>
  );
};

// Animated gradient text
export const AnimatedGradientText = ({ text, className = '', variants, ...props }) => {
  return (
    <AnimatedItem
      variants={variants}
      className={`text-gradient ${className}`}
      animate={{
        filter: [
          "drop-shadow(0 0 8px rgba(30, 232, 161, 0))", 
          "drop-shadow(0 0 8px rgba(30, 232, 161, 0.3))", 
          "drop-shadow(0 0 8px rgba(30, 232, 161, 0))"
        ]
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        repeatType: "reverse"
      }}
      {...props}
    >
      {text}
    </AnimatedItem>
  );
};

// Animated card with 3D effect
export const AnimatedCard = ({ children, className = '', variants, ...props }) => {
  return (
    <AnimatedItem
      variants={variants}
      className={`bg-white p-8 rounded-xl shadow-lg border border-transparent hover:border-[#1ee8a1] transition-all hover:shadow-xl group relative overflow-hidden card-3d ${className}`}
      whileHover={{ 
        y: -5,
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
      }}
      {...props}
    >
      {/* Background effects */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white to-transparent opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-[#1ee8a1] via-transparent to-transparent opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
      </div>
      
      {children}
    </AnimatedItem>
  );
};

// Animated icon
export const AnimatedIcon = ({ icon, className = '', variants, ...props }) => {
  return (
    <AnimatedItem
      variants={variants}
      className={`inline-flex items-center justify-center w-16 h-16 rounded-xl mb-6 bg-gradient-to-br from-[#1ee8a1] to-[#4dabf7] bg-opacity-10 text-2xl relative overflow-hidden ${className}`}
      whileHover={{ 
        borderRadius: "1.5rem 0.5rem 1.5rem 0.5rem",
        rotate: [0, 5, -5, 0],
        transition: { duration: 0.5 }
      }}
      {...props}
    >
      <div className="absolute inset-0 bg-white opacity-90"></div>
      <motion.div 
        className="relative z-10"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        {icon}
      </motion.div>
      
      {/* Pulsing ring effect */}
      <div className="absolute inset-0 border-2 border-[#1ee8a1] opacity-0 group-hover:opacity-100 rounded-xl group-hover:rounded-[1.5rem_0.5rem_1.5rem_0.5rem] transition-all duration-500"></div>
    </AnimatedItem>
  );
};

export default AnimatedSection;