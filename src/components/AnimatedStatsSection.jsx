import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';
import { FiTrendingUp } from 'react-icons/fi';

/**
 * AnimatedStatsSection - Dynamic statistics section with animated counters
 * 
 * Creates a modern stats display with animated numbers and visual effects
 * 
 * @param {Object} props
 * @param {Array} props.stats - Array of stat objects with value and label
 * @param {String} props.title - Section title
 * @param {String} props.subtitle - Section subtitle
 * @param {String} props.description - Section description
 */
const AnimatedStatsSection = ({ 
  stats = [
    { value: '97%', label: 'Client Satisfaction', color: '#1ee8a1' },
    { value: '150+', label: 'Projects Completed', color: '#4dabf7' },
    { value: '35+', label: 'Data Scientists', color: '#a855f7' },
    { value: '12+', label: 'Industry Awards', color: '#f97316' }
  ],
  title = "Our Impact in Numbers",
  subtitle = "Data-Driven Results",
  description = "See how our solutions have helped businesses achieve measurable success through data science and AI."
}) => {
  const controls = useAnimation();
  const [counters, setCounters] = useState(stats.map(() => 0));
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };
  
  // Parse the numeric part from the stat value
  const parseStatValue = (value) => {
    const numeric = parseFloat(value.replace(/[^0-9.]/g, ''));
    return isNaN(numeric) ? 0 : numeric;
  };
  
  // Get the suffix from the stat value (%, +, etc.)
  const getStatSuffix = (value) => {
    return value.replace(/[0-9.]/g, '');
  };
  
  // Handle counter animations when section comes into view
  useEffect(() => {
    if (isInView) {
      controls.start("visible");
      
      // Animate number counters
      stats.forEach((stat, index) => {
        const targetValue = parseStatValue(stat.value);
        const duration = 2000; // 2 seconds animation
        const startTime = Date.now();
        
        const updateCounter = () => {
          const currentTime = Date.now();
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          
          // Use easeOutQuart for a nice animation curve
          const easeOut = 1 - Math.pow(1 - progress, 4);
          const currentValue = Math.floor(easeOut * targetValue);
          
          setCounters(prev => {
            const newCounters = [...prev];
            newCounters[index] = currentValue;
            return newCounters;
          });
          
          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          }
        };
        
        requestAnimationFrame(updateCounter);
      });
    }
  }, [isInView, controls, stats]);
  
  return (
    <section 
      ref={sectionRef} 
      className="py-20 bg-white relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          className="absolute -top-40 -right-40 w-80 h-80 rounded-full"
          style={{ 
            background: "radial-gradient(circle, rgba(30,232,161,0.1) 0%, rgba(30,232,161,0.05) 50%, rgba(30,232,161,0) 70%)",
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.5, 0.7, 0.5],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut"
          }}
        />
        
        <motion.div 
          className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full"
          style={{ 
            background: "radial-gradient(circle, rgba(77,171,247,0.1) 0%, rgba(77,171,247,0.05) 50%, rgba(77,171,247,0) 70%)",
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut"
          }}
        />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]"></div>
      </div>
      
      <div className="container-custom relative z-10">
        {/* Section header */}
        {(title || subtitle || description) && (
          <div className="max-w-3xl mx-auto text-center mb-16">
            <motion.div
              initial="hidden"
              animate={controls}
              variants={containerVariants}
            >
              {subtitle && (
                <motion.span 
                  className="inline-block px-3 py-1 bg-[#1ee8a1] bg-opacity-20 text-[#1ee8a1] rounded-full text-sm font-medium mb-4"
                  variants={itemVariants}
                >
                  {subtitle}
                </motion.span>
              )}
              
              {title && (
                <motion.h2 
                  className="text-3xl md:text-4xl font-bold mb-6 relative"
                  variants={itemVariants}
                >
                  {title}
                  <motion.div 
                    className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 h-1 bg-[#1ee8a1] rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: isInView ? "80px" : 0 }}
                    transition={{ duration: 1, delay: 0.8 }}
                  />
                </motion.h2>
              )}
              
              {description && (
                <motion.p 
                  className="text-lg text-gray-600 max-w-2xl mx-auto"
                  variants={itemVariants}
                >
                  {description}
                </motion.p>
              )}
            </motion.div>
          </div>
        )}
        
        {/* Stats grid */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={controls}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="relative"
              variants={itemVariants}
              custom={index}
            >
              <Card3DStats
                statValue={`${counters[index]}${getStatSuffix(stat.value)}`}
                targetValue={stat.value}
                label={stat.label}
                color={stat.color || '#1ee8a1'}
                isInView={isInView}
                index={index}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

/**
 * Card3DStats - 3D stats card with hover effects
 */
const Card3DStats = ({ statValue, targetValue, label, color, isInView, index }) => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);
  
  // Handle mouse movement for 3D effect
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Calculate rotation based on mouse position relative to card center
    const x = (e.clientY - centerY) / 10;
    const y = (centerX - e.clientX) / 10;
    
    setRotate({ x, y });
  };
  
  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };
  
  return (
    <motion.div
      ref={cardRef}
      className="bg-white rounded-xl shadow-lg p-6 h-full transition-all duration-300 border border-gray-100 hover:border-transparent"
      style={{ 
        background: `linear-gradient(to bottom right, white, white, rgba(${color.replace('#', '').match(/.{2}/g).map(hex => parseInt(hex, 16)).join(', ')}, 0.03))`,
        boxShadow: isInView ? `0 10px 30px -5px rgba(${color.replace('#', '').match(/.{2}/g).map(hex => parseInt(hex, 16)).join(', ')}, 0.15)` : '0 5px 15px rgba(0,0,0,0.1)',
      }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ 
        opacity: 1, 
        y: 0,
        rotateX: rotate.x,
        rotateY: rotate.y,
      }}
      transition={{ 
        type: "spring",
        stiffness: 300,
        damping: 20,
        delay: index * 0.1,
      }}
      whileHover={{ 
        scale: 1.03,
        boxShadow: `0 15px 30px -5px rgba(${color.replace('#', '').match(/.{2}/g).map(hex => parseInt(hex, 16)).join(', ')}, 0.2)`,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="flex flex-col items-center text-center">
        <motion.div
          className="relative mb-3"
          initial={{ scale: 0 }}
          animate={{ scale: isInView ? 1 : 0 }}
          transition={{ 
            type: "spring",
            stiffness: 200,
            damping: 15,
            delay: 0.3 + index * 0.1,
          }}
        >
          <div className="absolute -inset-1 rounded-full opacity-20" style={{ backgroundColor: color }}></div>
          <div className="relative flex items-center justify-center w-10 h-10 rounded-full" style={{ backgroundColor: color }}>
            <FiTrendingUp className="text-white" size={20} />
          </div>
        </motion.div>
        
        <motion.div
          className="text-3xl md:text-4xl font-bold"
          style={{ color }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: isInView ? 1 : 0, 
            y: isInView ? 0 : 20,
          }}
          transition={{ 
            delay: 0.5 + index * 0.2,
            type: "spring",
            stiffness: 100,
            damping: 10,
          }}
        >
          {statValue}
        </motion.div>
        
        <motion.div 
          className="mt-2 text-sm text-gray-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: isInView ? 1 : 0 }}
          transition={{ delay: 0.7 + index * 0.2 }}
        >
          {label}
        </motion.div>
        
        {/* Progress circle */}
        <motion.div
          className="absolute top-0 right-0 w-full h-full pointer-events-none"
          initial={{ opacity: 0, rotate: -90 }}
          animate={{ 
            opacity: isInView ? 1 : 0,
            rotate: isInView ? 0 : -90
          }}
          transition={{ 
            delay: 0.6 + index * 0.2,
            duration: 1,
            ease: "easeOut"
          }}
        >
          <svg width="100%" height="100%" viewBox="0 0 120 120" className="absolute top-0 left-0">
            <circle 
              cx="60" 
              cy="60" 
              r="54"
              fill="none" 
              stroke="rgba(0,0,0,0.05)" 
              strokeWidth="3"
            />
            <motion.circle 
              cx="60" 
              cy="60" 
              r="54"
              fill="none" 
              stroke={color} 
              strokeWidth="3"
              strokeDasharray={339.292}
              strokeDashoffset={339.292}
              strokeLinecap="round"
              initial={{ strokeDashoffset: 339.292 }}
              animate={{ strokeDashoffset: isInView ? 339.292 * (1 - parseFloat(targetValue) / 100) : 339.292 }}
              transition={{ 
                duration: 1.5,
                delay: 0.8 + index * 0.2,
                ease: "easeOut"
              }}
              style={{
                transform: "rotate(-90deg)",
                transformOrigin: "center",
                opacity: 0.5
              }}
            />
          </svg>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default AnimatedStatsSection;