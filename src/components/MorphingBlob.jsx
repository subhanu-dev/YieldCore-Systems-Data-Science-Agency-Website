import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

/**
 * MorphingBlob - Advanced animated blob with SVG morphing effects
 * 
 * @param {Object} props
 * @param {string} props.colorStart - Start color for gradient
 * @param {string} props.colorEnd - End color for gradient
 * @param {number} props.duration - Animation duration in seconds
 * @param {number} props.size - Size in pixels
 * @param {number} props.complexity - Number of points (5-30)
 * @param {number} props.seed - Random seed for shape
 * @param {string} props.blendMode - CSS mix-blend-mode
 * @param {string} props.position - CSS position (absolute/relative)
 * @param {number} props.top - Top position (%)
 * @param {number} props.left - Left position (%)
 * @param {number} props.right - Right position (%)
 * @param {number} props.bottom - Bottom position (%)
 * @param {number} props.opacity - Blob opacity
 * @param {number} props.blur - Blur effect in pixels
 * @param {string} props.className - Additional CSS classes
 */
const MorphingBlob = ({
  colorStart = "#1ee8a1",
  colorEnd = "#4dabf7",
  duration = 20,
  size = 500,
  complexity = 8,
  seed = 42,
  blendMode = "normal",
  position = "absolute",
  top = null,
  left = null,
  right = null,
  bottom = null,
  opacity = 0.3,
  blur = 60,
  className = "",
  ...props
}) => {
  const [paths, setPaths] = useState([]);
  const [currentPath, setCurrentPath] = useState("");
  const [nextPath, setNextPath] = useState("");
  
  // Generate random points for blob
  const getRandomPoints = (pointCount, radius, irregularity, spikeyness, seed) => {
    // Set seed for reproducible randomness
    const random = () => {
      const x = Math.sin(seed++) * 10000;
      return x - Math.floor(x);
    };
    
    const points = [];
    const angleStep = (Math.PI * 2) / pointCount;
    
    for (let i = 0; i < pointCount; i++) {
      // Generate random angle and radius
      const angle = i * angleStep + random() * irregularity * angleStep;
      const radiusVariation = 1 - spikeyness + random() * spikeyness;
      
      // Convert to cartesian coordinates
      const x = Math.cos(angle) * radius * radiusVariation;
      const y = Math.sin(angle) * radius * radiusVariation;
      
      points.push({ x, y });
    }
    
    return points;
  };
  
  // Generate SVG path from points
  const generatePath = (points, smoothing = 0.6) => {
    const center = { x: 0, y: 0 };
    
    let path = `M ${points[0].x} ${points[0].y} `;
    
    for (let i = 0; i < points.length; i++) {
      const curr = points[i];
      const next = points[(i + 1) % points.length];
      
      const startControl = {
        x: curr.x + (next.x - curr.x) * smoothing,
        y: curr.y
      };
      
      const endControl = {
        x: next.x - (next.x - curr.x) * smoothing,
        y: next.y
      };
      
      path += `C ${startControl.x} ${startControl.y}, ${endControl.x} ${endControl.y}, ${next.x} ${next.y} `;
    }
    
    return path + 'Z';
  };
  
  // Generate blob paths
  useEffect(() => {
    const generateBlobs = (count) => {
      const newPaths = [];
      const radius = size / 2;
      
      let currentSeed = seed;
      
      for (let i = 0; i < count; i++) {
        const points = getRandomPoints(
          complexity,
          radius * 0.8, // Ensure blob doesn't exceed container
          0.5,  // irregularity
          0.4,  // spikeyness
          currentSeed + i * 100
        );
        
        newPaths.push(generatePath(points));
      }
      
      setPaths(newPaths);
      setCurrentPath(newPaths[0]);
      setNextPath(newPaths[1]);
    };
    
    generateBlobs(5);
  }, [complexity, size, seed]);
  
  // Animation variants for the SVG path
  const pathVariants = {
    animate: {
      d: [currentPath, nextPath],
    }
  };
  
  // Style for the container
  const containerStyle = {
    position,
    top: top !== null ? `${top}%` : undefined,
    left: left !== null ? `${left}%` : undefined,
    right: right !== null ? `${right}%` : undefined,
    bottom: bottom !== null ? `${bottom}%` : undefined,
    transform: 'translate(-50%, -50%)',
    width: size,
    height: size,
    filter: `blur(${blur}px)`,
    mixBlendMode: blendMode,
    opacity,
    zIndex: -1,
    pointerEvents: 'none',
  };
  
  // Generate ID for the gradient
  const gradientId = `blob-gradient-${seed}`;
  
  return (
    <div
      className={`morphing-blob ${className}`}
      style={containerStyle}
      {...props}
    >
      <svg
        viewBox={`-${size / 2} -${size / 2} ${size} ${size}`}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colorStart} />
            <stop offset="100%" stopColor={colorEnd} />
          </linearGradient>
        </defs>
        
        <motion.path
          fill={`url(#${gradientId})`}
          initial={{ d: currentPath }}
          animate={paths.length > 1 ? "animate" : {}}
          variants={pathVariants}
          transition={{
            duration,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut"
          }}
          onAnimationComplete={() => {
            // Cycle through paths
            const nextIndex = (paths.indexOf(nextPath) + 1) % paths.length;
            setCurrentPath(nextPath);
            setNextPath(paths[nextIndex]);
          }}
        />
      </svg>
    </div>
  );
};

export default MorphingBlob;