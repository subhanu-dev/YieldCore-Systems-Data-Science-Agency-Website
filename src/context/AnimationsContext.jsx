import React, { createContext, useContext, useRef, useEffect, useState } from 'react';
import { 
  createParticles, 
  createMagneticEffect, 
  createParallaxEffect, 
  createTypingEffect,
  createCircularProgress
} from '../utils/animationUtils';

// Create the animations context
const AnimationsContext = createContext();

// Custom hook to use animations
export const useAnimations = () => {
  const context = useContext(AnimationsContext);
  if (!context) {
    throw new Error('useAnimations must be used within an AnimationsProvider');
  }
  return context;
};

// Provider component
export const AnimationsProvider = ({ children }) => {
  // Animation state and refs
  const [isInView, setIsInView] = useState({});
  const particleContainers = useRef({});
  const magneticElements = useRef({});
  const parallaxElements = useRef({});
  const typingElements = useRef({});
  const circleProgressElements = useRef({});

  // Clean up references when component unmounts
  const cleanupFunctions = useRef({});

  // Register a particle container
  const registerParticleContainer = (id, element, options = {}) => {
    if (!element || particleContainers.current[id]) return;
    
    particleContainers.current[id] = element;
    
    // Initialize particles
    if (!cleanupFunctions.current[`particles-${id}`]) {
      const cleanup = createParticles(element, {
        count: window.innerWidth < 768 ? 15 : 30,
        colorBase: '#1ee8a1',
        ...options
      });
      
      cleanupFunctions.current[`particles-${id}`] = cleanup;
    }
    
    return () => {
      if (cleanupFunctions.current[`particles-${id}`]) {
        cleanupFunctions.current[`particles-${id}`]();
        delete cleanupFunctions.current[`particles-${id}`];
      }
      delete particleContainers.current[id];
    };
  };

  // Register a magnetic element
  const registerMagneticElement = (id, element, options = {}) => {
    if (!element || magneticElements.current[id]) return;
    
    magneticElements.current[id] = element;
    
    // Initialize magnetic effect
    if (!cleanupFunctions.current[`magnetic-${id}`]) {
      const cleanup = createMagneticEffect(element, {
        intensity: 0.3,
        ...options
      });
      
      cleanupFunctions.current[`magnetic-${id}`] = cleanup;
    }
    
    return () => {
      if (cleanupFunctions.current[`magnetic-${id}`]) {
        cleanupFunctions.current[`magnetic-${id}`]();
        delete cleanupFunctions.current[`magnetic-${id}`];
      }
      delete magneticElements.current[id];
    };
  };

  // Register a parallax group
  const registerParallaxElements = (id, elements, options = {}) => {
    if (!elements || elements.length === 0 || parallaxElements.current[id]) return;
    
    // Filter out null elements
    const validElements = elements.filter(el => el !== null);
    
    if (validElements.length === 0) return;
    
    parallaxElements.current[id] = validElements;
    
    // Initialize parallax effect
    if (!cleanupFunctions.current[`parallax-${id}`]) {
      const cleanup = createParallaxEffect(validElements, {
        speedFactor: 0.05,
        ...options
      });
      
      cleanupFunctions.current[`parallax-${id}`] = cleanup;
    }
    
    return () => {
      if (cleanupFunctions.current[`parallax-${id}`]) {
        cleanupFunctions.current[`parallax-${id}`]();
        delete cleanupFunctions.current[`parallax-${id}`];
      }
      delete parallaxElements.current[id];
    };
  };

  // Register a typing text element
  const registerTypingElement = (id, element, textArray, options = {}) => {
    if (!element || !textArray || !textArray.length || typingElements.current[id]) return;
    
    typingElements.current[id] = {
      element,
      textArray
    };
    
    // Initialize typing effect
    if (!cleanupFunctions.current[`typing-${id}`]) {
      const cleanup = createTypingEffect(element, textArray, {
        typingSpeed: 80,
        delayAfterType: 1500,
        ...options
      });
      
      cleanupFunctions.current[`typing-${id}`] = cleanup;
    }
    
    return () => {
      if (cleanupFunctions.current[`typing-${id}`]) {
        cleanupFunctions.current[`typing-${id}`]();
        delete cleanupFunctions.current[`typing-${id}`];
      }
      delete typingElements.current[id];
    };
  };

  // Register a circle progress element
  const registerCircleProgress = (id, svgElement, value, options = {}) => {
    if (!svgElement || circleProgressElements.current[id]) return;
    
    circleProgressElements.current[id] = {
      element: svgElement,
      value
    };
    
    // Initialize circle progress
    createCircularProgress(svgElement, value, options);
    
    return () => {
      delete circleProgressElements.current[id];
    };
  };

  // Create intersection observer for tracking elements in view
  const createIntersectionObserver = (id, element, threshold = 0.2) => {
    if (!element) return;
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(prev => ({
          ...prev,
          [id]: entry.isIntersecting
        }));
      },
      { threshold }
    );
    
    observer.observe(element);
    
    return () => {
      observer.unobserve(element);
      observer.disconnect();
    };
  };

  // Clean up all animations when component unmounts
  useEffect(() => {
    return () => {
      Object.values(cleanupFunctions.current).forEach(cleanup => {
        if (typeof cleanup === 'function') {
          cleanup();
        }
      });
    };
  }, []);

  // Context value
  const value = {
    isInView,
    registerParticleContainer,
    registerMagneticElement,
    registerParallaxElements,
    registerTypingElement,
    registerCircleProgress,
    createIntersectionObserver
  };

  return (
    <AnimationsContext.Provider value={value}>
      {children}
    </AnimationsContext.Provider>
  );
};

export default AnimationsContext;