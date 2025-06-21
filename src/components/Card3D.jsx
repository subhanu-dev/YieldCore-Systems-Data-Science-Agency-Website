import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

/**
 * Card3D - Interactive 3D card component with parallax effects
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Card content
 * @param {string} props.className - Additional CSS classes
 * @param {number} props.depth - 3D depth effect intensity (0-1)
 * @param {number} props.rotationIntensity - Rotation sensitivity (0-1)
 * @param {boolean} props.shadow - Whether to show dynamic shadow
 * @param {boolean} props.glare - Whether to show glare effect
 * @param {boolean} props.border - Whether to show animated border
 * @param {string} props.borderColor - Border color (hex/rgb)
 * @param {boolean} props.autoRotate - Enable auto rotation when not hovering
 */
const Card3D = ({
  children,
  className = "",
  depth = 0.7,
  rotationIntensity = 0.7,
  shadow = true,
  glare = true,
  border = true,
  borderColor = "#1ee8a1",
  autoRotate = false,
  ...props
}) => {
  const cardRef = useRef(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  
  // Angle limits for rotation
  const maxRotation = 18 * rotationIntensity;
  
  // Set up card dimensions and animation
  useEffect(() => {
    setIsMounted(true);
    
    if (autoRotate && !isHovered) {
      const interval = setInterval(() => {
        // Create subtle automatic rotation when not being hovered
        setRotation({
          x: Math.sin(Date.now() / 2000) * maxRotation * 0.3,
          y: Math.cos(Date.now() / 3000) * maxRotation * 0.3,
        });
      }, 50);
      
      return () => clearInterval(interval);
    }
  }, [autoRotate, isHovered, maxRotation]);
  
  // Handle mousemove for 3D effect
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    
    // Get card dimensions and position
    const rect = cardRef.current.getBoundingClientRect();
    
    // Calculate cursor position relative to card center (normalize from -1 to 1)
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    
    // Set rotation based on cursor position
    setRotation({
      x: -y * maxRotation, // Negative to make tilt feel natural (tilt top toward cursor)
      y: x * maxRotation,
    });
    
    // Set position for parallax effect inside card
    setPosition({
      x: x * 10 * depth,
      y: y * 10 * depth,
    });
  };
  
  const handleMouseEnter = () => {
    setIsHovered(true);
  };
  
  const handleMouseLeave = () => {
    setIsHovered(false);
    // Reset to neutral or auto-rotate state
    if (!autoRotate) {
      setRotation({ x: 0, y: 0 });
    }
    setPosition({ x: 0, y: 0 });
  };
  
  // RGB values for the border color
  const getRGBA = (hex, opacity = 1) => {
    let r = 0, g = 0, b = 0;
    
    if (hex.startsWith('#')) {
      r = parseInt(hex.slice(1, 3), 16);
      g = parseInt(hex.slice(3, 5), 16);
      b = parseInt(hex.slice(5, 7), 16);
    }
    
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  };
  
  return (
    <motion.div
      ref={cardRef}
      className={`relative overflow-hidden transition-colors ${className}`}
      style={{
        transformStyle: "preserve-3d",
        willChange: "transform, box-shadow",
      }}
      animate={{
        rotateX: rotation.x,
        rotateY: rotation.y,
        boxShadow: shadow 
          ? isHovered 
            ? `0 20px 40px ${getRGBA(borderColor, 0.4)}, 0 5px 15px rgba(0,0,0,0.1)` 
            : '0 5px 15px rgba(0,0,0,0.1)'
          : 'none',
        borderColor: border && isHovered ? getRGBA(borderColor, 0.8) : 'transparent',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{
        rotateX: { type: "spring", stiffness: 100, damping: 20 },
        rotateY: { type: "spring", stiffness: 100, damping: 20 },
        boxShadow: { duration: 0.2 },
        borderColor: { duration: 0.2 },
      }}
      {...props}
    >
      {/* Animated border */}
      {border && (
        <motion.div
          className="absolute inset-0 rounded-[inherit] pointer-events-none"
          style={{ 
            borderRadius: 'inherit',
            border: '2px solid transparent',
          }}
          animate={{
            borderColor: isHovered ? borderColor : 'transparent',
            opacity: isHovered ? 1 : 0,
          }}
          transition={{ duration: 0.2 }}
        />
      )}
      
      {/* Glare effect */}
      {glare && (
        <motion.div
          className="absolute inset-0 pointer-events-none z-10 rounded-[inherit]"
          style={{
            background: `radial-gradient(circle at ${position.x * 2 + 50}% ${position.y * 2 + 50}%, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 60%)`,
            transform: "translateZ(1px)",
          }}
          animate={{
            opacity: isHovered ? 0.7 : 0,
          }}
          transition={{ duration: 0.3 }}
        />
      )}
      
      {/* Content with parallax effect */}
      <motion.div
        className="relative z-0 w-full h-full"
        animate={{
          x: position.x,
          y: position.y,
        }}
        transition={{ type: "spring", stiffness: 100, damping: 15 }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

export default Card3D;