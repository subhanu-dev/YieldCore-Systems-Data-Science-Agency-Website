import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

/**
 * ScrollAnimatedSection - Section with advanced scroll-triggered animations
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Section content
 * @param {string} props.className - Additional class names
 * @param {string} props.title - Section title
 * @param {string} props.subtitle - Section subtitle
 * @param {string} props.description - Section description
 * @param {string} props.background - Section background color
 * @param {string} props.titleColor - Title color
 * @param {string} props.subtitleColor - Subtitle color
 * @param {string} props.descriptionColor - Description color
 * @param {string} props.accentColor - Accent color for decorative elements
 * @param {string} props.animationType - Animation effect type
 * @param {boolean} props.withBlobAnimation - Show animated blob background
 * @param {boolean} props.withGridPattern - Show grid pattern background
 */
const ScrollAnimatedSection = ({
  children,
  className = "",
  title = "",
  subtitle = "",
  description = "",
  background = "bg-white",
  titleColor = "text-gray-900",
  subtitleColor = "text-[#1ee8a1]",
  descriptionColor = "text-gray-600",
  accentColor = "#1ee8a1",
  animationType = "fade", // fade, slide, scale, zoom, stagger
  withBlobAnimation = false,
  withGridPattern = false,
  ...props
}) => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const contentRef = useRef(null);
  const [drawn, setDrawn] = useState(false);
  
  // Check if section is in view
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const isTitleInView = useInView(titleRef, { once: true, amount: 0.5 });
  const isContentInView = useInView(contentRef, { once: true, amount: 0.2 });
  
  // Track scroll progress for parallax effects
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  // Parallax transformations
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1.1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.6, 1], [0.7, 1, 1, 0.7]);
  
  // Trigger line drawing animation when title is in view
  useEffect(() => {
    if (isTitleInView) {
      setTimeout(() => {
        setDrawn(true);
      }, 500);
    }
  }, [isTitleInView]);
  
  // Configure animation variants based on animation type
  const getAnimationVariants = (type) => {
    switch(type) {
      case 'slide':
        return {
          hidden: { opacity: 0, x: -50 },
          visible: { 
            opacity: 1, 
            x: 0, 
            transition: { 
              type: "spring", 
              stiffness: 100, 
              damping: 12,
              duration: 0.6 
            }
          }
        };
        
      case 'scale':
        return {
          hidden: { opacity: 0, scale: 0.9 },
          visible: { 
            opacity: 1, 
            scale: 1, 
            transition: { 
              type: "spring", 
              stiffness: 100, 
              damping: 12,
              duration: 0.6 
            }
          }
        };
        
      case 'zoom':
        return {
          hidden: { opacity: 0, scale: 1.2 },
          visible: { 
            opacity: 1, 
            scale: 1, 
            transition: { 
              type: "spring", 
              stiffness: 100, 
              damping: 12,
              duration: 0.6 
            }
          }
        };
        
      case 'stagger':
        return {
          hidden: { opacity: 0, y: 20 },
          visible: (custom) => ({ 
            opacity: 1, 
            y: 0, 
            transition: { 
              delay: custom * 0.2,
              type: "spring", 
              stiffness: 100, 
              damping: 12,
              duration: 0.5 
            }
          })
        };
        
      case 'fade':
      default:
        return {
          hidden: { opacity: 0, y: 20 },
          visible: { 
            opacity: 1, 
            y: 0, 
            transition: { 
              type: "spring", 
              stiffness: 100, 
              damping: 12,
              duration: 0.6 
            }
          }
        };
    }
  };
  
  // Get animation variants based on selected type
  const animationVariants = getAnimationVariants(animationType);
  
  // Container variants for staggered children animations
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
  
  return (
    <section
      ref={sectionRef}
      className={`py-20 relative overflow-hidden ${background} ${className}`}
      {...props}
    >
      {/* Blob animations in background */}
      {withBlobAnimation && (
        <>
          <motion.div 
            className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 mix-blend-multiply blur-3xl"
            style={{ 
              background: accentColor, 
              y: backgroundY 
            }}
            animate={{ 
              x: [0, 20, 0], 
              y: [0, -20, 0],
              scale: [1, 1.1, 1],
              rotate: [0, 10, 0],
            }} 
            transition={{ 
              duration: 20, 
              ease: "easeInOut", 
              repeat: Infinity,
              repeatType: "reverse" 
            }}
          />
          
          <motion.div 
            className="absolute bottom-0 left-0 w-72 h-72 rounded-full opacity-10 mix-blend-multiply blur-3xl"
            style={{ 
              background: "rgba(77, 171, 247, 0.7)",
              y: useTransform(scrollYProgress, [0, 1], [0, 50]) 
            }}
            animate={{ 
              x: [0, -30, 0], 
              y: [0, 30, 0],
              scale: [1, 0.9, 1],
            }} 
            transition={{ 
              duration: 15, 
              ease: "easeInOut", 
              repeat: Infinity,
              repeatType: "reverse",
              delay: 1
            }}
          />
        </>
      )}
      
      {/* Grid pattern background */}
      {withGridPattern && (
        <div className="absolute inset-0 overflow-hidden">
          <motion.div 
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundSize: '30px 30px',
              backgroundImage: 'linear-gradient(to right, rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.1) 1px, transparent 1px)'
            }}
            animate={{
              backgroundPosition: ['0px 0px', '30px 30px']
            }}
            transition={{
              duration: 30,
              ease: "linear",
              repeat: Infinity
            }}
          />
        </div>
      )}
      
      <div className="container-custom relative z-10">
        {/* Section header */}
        {(title || subtitle || description) && (
          <div className="max-w-3xl mx-auto text-center mb-16">
            <motion.div
              ref={titleRef}
              initial="hidden"
              animate={isTitleInView ? "visible" : "hidden"}
              variants={containerVariants}
            >
              {subtitle && (
                <motion.span 
                  className={`inline-block px-3 py-1 bg-opacity-20 rounded-full text-sm font-medium mb-4 ${subtitleColor}`}
                  style={{ backgroundColor: `${accentColor}20` }}
                  variants={animationVariants}
                  custom={0}
                >
                  {subtitle}
                </motion.span>
              )}
              
              {title && (
                <motion.h2 
                  className={`text-3xl md:text-4xl font-bold mb-6 relative inline-block ${titleColor}`}
                  variants={animationVariants}
                  custom={1}
                >
                  {title}
                  <motion.div 
                    className="absolute -bottom-2 left-0 h-1 rounded-full"
                    style={{ background: accentColor }}
                    initial={{ width: 0 }}
                    animate={{ width: drawn ? "100%" : 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  />
                </motion.h2>
              )}
              
              {description && (
                <motion.p 
                  className={`text-lg max-w-2xl mx-auto ${descriptionColor}`}
                  variants={animationVariants}
                  custom={2}
                >
                  {description}
                </motion.p>
              )}
            </motion.div>
          </div>
        )}
        
        {/* Content section with scroll animations */}
        <motion.div
          ref={contentRef}
          initial="hidden"
          animate={isContentInView ? "visible" : "hidden"}
          variants={containerVariants}
          style={{ 
            opacity: animationType === "fade" ? opacity : 1,
            scale: animationType === "scale" ? scale : 1,
          }}
        >
          {/* Check if children are provided as a function */}
          {typeof children === 'function' 
            ? children({ 
                isInView, 
                scrollYProgress, 
                variants: animationVariants 
              }) 
            : children
          }
        </motion.div>
      </div>
    </section>
  );
};

export default ScrollAnimatedSection;