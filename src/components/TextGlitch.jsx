import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

/**
 * TextGlitch - Advanced text effect with glitch/distortion animations
 * 
 * @param {Object} props
 * @param {string} props.text - Text to display
 * @param {string} props.as - HTML element to render (h1, h2, p, etc)
 * @param {string} props.glitchText - Alternative text for glitch effect
 * @param {string} props.color - Text color
 * @param {string} props.glitchColor - Glitch effect color
 * @param {number} props.intensity - Glitch intensity (0-1)
 * @param {number} props.speed - Animation speed (1-10)
 * @param {boolean} props.hover - Only glitch on hover
 * @param {string} props.className - Additional CSS classes
 */
const TextGlitch = ({
  text,
  as: Element = 'h2',
  glitchText = '',
  color = 'inherit',
  glitchColor = '#1ee8a1',
  intensity = 0.5,
  speed = 5,
  hover = false,
  className = '',
  ...props
}) => {
  const [isHovering, setIsHovering] = useState(false);
  const [isGlitching, setIsGlitching] = useState(!hover);
  const [displayText, setDisplayText] = useState(text);
  const intervalRef = useRef(null);
  
  // Characters to use in the glitch effect
  const glitchChars = "!<>-_\\/@#$%&*()=+?0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const alternativeText = glitchText || text;
  
  // Randomize characters for the glitch effect
  const randomizeText = () => {
    if (!isGlitching) return;
    
    // Calculate how many characters to glitch based on intensity
    const textArray = text.split('');
    const glitchCount = Math.floor(textArray.length * intensity * Math.random());
    
    // Make a copy of the text array
    const newTextArray = [...textArray];
    
    // Randomly replace characters
    for (let i = 0; i < glitchCount; i++) {
      const index = Math.floor(Math.random() * textArray.length);
      
      // 20% chance to use alternative text character if available
      if (Math.random() < 0.2 && alternativeText.length > index) {
        newTextArray[index] = alternativeText[index];
      } else {
        // Otherwise use a random glitch character
        newTextArray[index] = glitchChars[Math.floor(Math.random() * glitchChars.length)];
      }
    }
    
    setDisplayText(newTextArray.join(''));
  };
  
  // Handle glitch effect
  useEffect(() => {
    if (!hover || isHovering) {
      // Start glitch effect
      setIsGlitching(true);
      
      // Calculate interval based on speed (faster = more frequent updates)
      const interval = 1000 / speed;
      
      // Set up interval for text randomization
      intervalRef.current = setInterval(() => {
        randomizeText();
        
        // Occasionally show the original text (10% chance)
        if (Math.random() > 0.9) {
          setDisplayText(text);
        }
      }, interval);
      
      // Clean up interval when component unmounts or hover state changes
      return () => {
        clearInterval(intervalRef.current);
        setDisplayText(text); // Reset to original text
      };
    } else {
      // Stop glitching when not hovering in hover mode
      setIsGlitching(false);
      setDisplayText(text);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
  }, [hover, isHovering, speed, text]);
  
  // Randomly generate glitching positions
  const generateGlitchPositions = () => {
    const positions = [];
    const glitchCount = Math.floor(3 * intensity);
    
    for (let i = 0; i < glitchCount; i++) {
      positions.push({
        x: Math.random() * 10 - 5, // -5px to +5px
        y: Math.random() * 6 - 3,  // -3px to +3px
        opacity: Math.random() * 0.5 + 0.5
      });
    }
    
    return positions;
  };
  
  const glitchPositions = generateGlitchPositions();
  
  return (
    <div 
      className={`relative inline-block ${className}`}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      style={{ color }}
      {...props}
    >
      {/* Glitch layers (rendered only when glitching) */}
      {(isGlitching || isHovering) && (
        <>
          {/* Generate multiple glitch layers based on intensity */}
          {glitchPositions.map((position, index) => (
            <motion.div
              key={index}
              className="absolute inset-0 pointer-events-none overflow-hidden"
              style={{ 
                color: glitchColor,
                opacity: position.opacity,
                mixBlendMode: 'lighten',
                whiteSpace: 'nowrap'
              }}
              animate={{
                x: [position.x, -position.x, position.x/2, -position.x/2, 0],
                y: [position.y, -position.y, position.y/2, -position.y/2, 0],
                opacity: [position.opacity, position.opacity * 0.7, position.opacity],
                clipPath: [
                  `inset(${Math.random() * 100}% 0 ${Math.random() * 100}% 0)`,
                  `inset(${Math.random() * 100}% 0 ${Math.random() * 100}% 0)`,
                  `inset(${Math.random() * 100}% 0 ${Math.random() * 100}% 0)`,
                  `inset(0 0 0 0)`
                ]
              }}
              transition={{
                duration: 0.2,
                ease: "steps(1)",
                repeat: Infinity,
                repeatType: "reverse"
              }}
            >
              <Element className="whitespace-nowrap">
                {displayText}
              </Element>
            </motion.div>
          ))}
        </>
      )}
      
      {/* Main text layer */}
      <Element className="relative z-10">
        {displayText}
      </Element>
    </div>
  );
};

export default TextGlitch;