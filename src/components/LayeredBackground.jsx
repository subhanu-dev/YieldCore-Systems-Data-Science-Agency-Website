import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

/**
 * A modern layered background component with 3D parallax effect
 * 
 * @param {Object} props
 * @param {string} props.className - Additional CSS classes
 * @param {string} props.baseColor - Base color for the background
 * @param {boolean} props.enableGrain - Enable grain texture effect
 * @param {boolean} props.enableGrid - Enable grid lines
 * @param {boolean} props.enableVignette - Enable vignette effect
 * @param {number} props.intensity - Effect intensity (0-1)
 */
const LayeredBackground = ({
  className = '',
  baseColor = '#111827',
  enableGrain = true,
  enableGrid = true,
  enableVignette = true,
  intensity = 0.5,
  children
}) => {
  const containerRef = useRef(null);
  const mouseMoveRef = useRef({ x: 0, y: 0 });
  const gradientRef = useRef(null);
  const layer1Ref = useRef(null);
  const layer2Ref = useRef(null);
  
  // Handle mouse movement for parallax effect
  useEffect(() => {
    if (!containerRef.current) return;
    
    const handleMouseMove = (e) => {
      const container = containerRef.current;
      if (!container) return;
      
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      
      mouseMoveRef.current = { x, y };
      
      // Update gradient position
      if (gradientRef.current) {
        const gradX = (x - 0.5) * 200 * intensity;
        const gradY = (y - 0.5) * 200 * intensity;
        gradientRef.current.style.transform = `translate(${gradX}px, ${gradY}px)`;
      }
      
      // Update layer positions for parallax effect
      if (layer1Ref.current) {
        const layerX = (x - 0.5) * 30 * intensity;
        const layerY = (y - 0.5) * 30 * intensity;
        layer1Ref.current.style.transform = `translate(${layerX}px, ${layerY}px)`;
      }
      
      if (layer2Ref.current) {
        const layerX = (x - 0.5) * 15 * intensity;
        const layerY = (y - 0.5) * 15 * intensity;
        layer2Ref.current.style.transform = `translate(${layerX}px, ${layerY}px)`;
      }
    };
    
    const container = containerRef.current;
    container.addEventListener('mousemove', handleMouseMove);
    
    // Handle window resize
    const handleResize = () => {
      if (gradientRef.current) {
        gradientRef.current.style.width = `${window.innerWidth * 1.5}px`;
        gradientRef.current.style.height = `${window.innerHeight * 1.5}px`;
      }
    };
    
    window.addEventListener('resize', handleResize);
    handleResize();
    
    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, [intensity]);
  
  return (
    <div 
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      style={{
        backgroundColor: baseColor,
      }}
    >
      {/* Animated gradient background */}
      <div 
        ref={gradientRef}
        className="absolute -top-1/4 -left-1/4 w-[150%] h-[150%] transition-transform duration-[1.5s] ease-out"
        style={{
          background: `radial-gradient(circle at center, rgba(30, 232, 161, 0.15) 0%, rgba(30, 232, 161, 0.05) 20%, rgba(30, 232, 161, 0) 70%)`,
        }}
      ></div>
      
      {/* Grid layer */}
      {enableGrid && (
        <div 
          ref={layer1Ref}
          className="absolute inset-0 transition-transform duration-[1s] pointer-events-none"
        >
          <div 
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px',
            }}
          ></div>
        </div>
      )}
      
      {/* Dots layer */}
      {enableGrid && (
        <div 
          ref={layer2Ref}
          className="absolute inset-0 transition-transform duration-[1.2s] pointer-events-none"
        >
          <div 
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.2) 1px, transparent 1px)`,
              backgroundSize: '20px 20px',
            }}
          ></div>
        </div>
      )}
      
      {/* Grain texture */}
      {enableGrain && (
        <motion.div 
          className="absolute inset-0 opacity-[0.08] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
          animate={{
            opacity: [0.04, 0.06, 0.04],
          }}
          transition={{
            repeat: Infinity,
            duration: 8,
            ease: "linear",
          }}
        ></motion.div>
      )}
      
      {/* Vignette effect */}
      {enableVignette && (
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle at center, transparent 30%, ${baseColor} 80%)`,
            opacity: 0.6,
          }}
        ></div>
      )}
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default LayeredBackground;