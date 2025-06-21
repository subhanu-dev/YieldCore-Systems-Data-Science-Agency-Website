import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useAnimation } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

/**
 * HeroParallax - Advanced 3D parallax hero section
 * 
 * @param {Object} props
 * @param {string} props.title - Hero title
 * @param {string} props.subtitle - Hero subtitle
 * @param {string} props.description - Hero description
 * @param {string} props.primaryCTA - Primary CTA text
 * @param {string} props.primaryCTALink - Primary CTA link
 * @param {string} props.secondaryCTA - Secondary CTA text
 * @param {string} props.secondaryCTALink - Secondary CTA link
 * @param {string} props.imageUrl - Hero image URL
 * @param {Array} props.floatingElements - Array of floating elements data
 */
const HeroParallax = ({
  title = "Transform Data Into Business Growth",
  subtitle = "Leading Data Science & AI Services",
  description = "Unlock the power of your data with our expert data science and AI solutions. From advanced analytics to machine learning, we help businesses make smarter decisions.",
  primaryCTA = "Get Started",
  primaryCTALink = "/contact",
  secondaryCTA = "Our Services",
  secondaryCTALink = "/services",
  imageUrl = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
  floatingElements = [],
  ...props
}) => {
  const heroRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isInView, setIsInView] = useState(false);
  const controls = useAnimation();
  
  // Scroll-based animations
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  // Smooth scrollYProgress for animations
  const smoothScroll = useSpring(scrollYProgress, { 
    stiffness: 100, 
    damping: 30 
  });
  
  // Parallax transformations based on scroll
  const y = useTransform(smoothScroll, [0, 1], [0, 300]);
  const opacity = useTransform(smoothScroll, [0, 0.5], [1, 0]);
  
  // Track mouse movement for parallax effect
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const handleMouseMove = (e) => {
      // Get viewport dimensions
      const { innerWidth, innerHeight } = window;
      
      // Normalize mouse position between -0.5 and 0.5
      const x = (e.clientX / innerWidth - 0.5);
      const y = (e.clientY / innerHeight - 0.5);
      
      setMousePosition({ x, y });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  
  // Intersection observer to trigger animations
  useEffect(() => {
    if (!heroRef.current) return;
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          controls.start("visible");
        } else {
          setIsInView(false);
        }
      },
      { threshold: 0.1 }
    );
    
    observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, [controls]);
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
        when: "beforeChildren"
      }
    }
  };
  
  const titleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
        when: "beforeChildren",
        staggerChildren: 0.04
      }
    }
  };
  
  const letterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 200, damping: 10 }
    }
  };
  
  // Split title into words and letters for animation
  const titleWords = title.split(" ");
  
  return (
    <section 
      ref={heroRef}
      className="pt-32 pb-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden"
      {...props}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Modern animated grid pattern */}
        <motion.div 
          className="absolute inset-0 animated-grid opacity-10"
          style={{
            backgroundSize: '40px 40px',
            backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)'
          }}
          animate={{
            backgroundPosition: ['0px 0px', '40px 40px']
          }}
          transition={{
            duration: 20,
            ease: "linear",
            repeat: Infinity
          }}
        />
        
        {/* Dynamic gradient blobs */}
        <motion.div 
          className="absolute top-1/4 -right-48 w-96 h-96 bg-[#1ee8a1] rounded-full opacity-20 blur-[100px]"
          animate={{ 
            scale: [1, 1.2, 1],
            x: [0, 20, 0],
            y: [0, -20, 0],
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity,
            repeatType: "reverse" 
          }}
          style={{ 
            x: useTransform(
              mousePosition.x, 
              [-0.5, 0.5], 
              [-20, 20]
            ),
            y: useTransform(
              mousePosition.y, 
              [-0.5, 0.5], 
              [-20, 20]
            ) 
          }}
        />
        
        <motion.div 
          className="absolute -bottom-48 -left-48 w-96 h-96 bg-gradient-to-br from-[#1ee8a1] to-blue-500 opacity-10 blur-[120px]"
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, 10, 0] 
          }}
          transition={{ 
            duration: 10, 
            repeat: Infinity,
            repeatType: "reverse" 
          }}
          style={{ 
            x: useTransform(
              mousePosition.x, 
              [-0.5, 0.5], 
              [20, -20]
            ),
            y: useTransform(
              mousePosition.y, 
              [-0.5, 0.5], 
              [20, -20]
            ) 
          }}
        />
        
        {/* Data flow patterns */}
        <motion.div 
          className="absolute inset-0 data-flow opacity-5"
          animate={{
            backgroundPosition: ['0% 0%', '200% 100%']
          }}
          transition={{
            duration: 20,
            ease: "linear",
            repeat: Infinity
          }}
        />
        
        {/* Advanced animated circling particles with glow */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64">
          <motion.div 
            className="absolute w-4 h-4 bg-[#1ee8a1] rounded-full"
            style={{ 
              boxShadow: "0 0 10px rgba(30, 232, 161, 0.5)",
              filter: "blur(1px)"
            }}
            animate={{
              rotate: [0, 360],
              x: [0, 0],
              y: [0, 0],
            }}
            transition={{
              rotate: { 
                duration: 8,
                ease: "linear",
                repeat: Infinity
              }
            }}
          />
        </div>
        
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48">
          <motion.div 
            className="absolute w-3 h-3 bg-[#1ee8a1] rounded-full"
            style={{ 
              boxShadow: "0 0 10px rgba(30, 232, 161, 0.5)",
              filter: "blur(1px)"
            }}
            animate={{
              rotate: [0, -360],
              x: [0, 0],
              y: [0, 0],
            }}
            transition={{
              rotate: { 
                duration: 12,
                ease: "linear",
                repeat: Infinity
              }
            }}
          />
        </div>
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          className="flex flex-col lg:flex-row items-center justify-between gap-12"
          initial="hidden"
          animate={controls}
          variants={containerVariants}
        >
          <div className="lg:w-1/2">
            <motion.div className="space-y-6" variants={containerVariants}>
              {/* Animated badge */}
              <motion.span 
                className="inline-block px-4 py-2 bg-gradient-to-r from-[#1ee8a1] to-[#4dabf7] bg-opacity-20 text-white rounded-full text-sm font-medium mb-2"
                variants={{
                  hidden: { opacity: 0, scale: 0.8, y: 10 },
                  visible: { 
                    opacity: 1, 
                    scale: 1, 
                    y: 0,
                    transition: {
                      type: "spring",
                      stiffness: 100,
                      damping: 10
                    }
                  }
                }}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0px 0px 15px rgba(30, 232, 161, 0.5)" 
                }}
              >
                {subtitle}
              </motion.span>
              
              {/* Animated title with letter animations */}
              <motion.h1 
                className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
                variants={titleVariants}
              >
                {titleWords.map((word, wordIndex) => (
                  <span key={wordIndex} className="inline-block mr-[0.25em] relative">
                    {Array.from(word).map((letter, letterIndex) => (
                      <motion.span
                        key={letterIndex}
                        className="inline-block"
                        variants={letterVariants}
                      >
                        {letter}
                      </motion.span>
                    ))}
                    {wordIndex === titleWords.length - 1 ? null : " "}
                  </span>
                ))}
                
                {/* Gradient underline */}
                <motion.div
                  className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-[#1ee8a1] to-[#4dabf7] rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: isInView ? "100%" : 0 }}
                  transition={{ delay: 1.2, duration: 0.8 }}
                />
              </motion.h1>
              
              {/* Animated description */}
              <motion.p 
                className="text-xl text-gray-300 max-w-lg"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { 
                    opacity: 1, 
                    y: 0,
                    transition: {
                      type: "spring",
                      stiffness: 100,
                      damping: 10,
                      delay: 0.8
                    }
                  }
                }}
              >
                {description}
              </motion.p>
              
              {/* Animated CTA buttons */}
              <motion.div 
                className="flex flex-col sm:flex-row gap-4"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { 
                    opacity: 1, 
                    y: 0,
                    transition: {
                      type: "spring",
                      stiffness: 100,
                      damping: 10,
                      delay: 1
                    }
                  }
                }}
              >
                {/* Primary CTA Button */}
                <motion.div
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0px 0px 15px rgba(30, 232, 161, 0.5)" 
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to={primaryCTALink}
                    className="inline-block py-3 px-8 bg-gradient-to-r from-[#1ee8a1] to-[#4dabf7] text-black font-bold rounded-full flex items-center justify-center"
                  >
                    {primaryCTA}
                    <motion.div
                      animate={{
                        x: [0, 5, 0],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        repeatType: "reverse"
                      }}
                      className="ml-2"
                    >
                      <FiArrowRight className="text-black" />
                    </motion.div>
                  </Link>
                </motion.div>
                
                {/* Secondary CTA Button */}
                <motion.div
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0px 0px 10px rgba(255, 255, 255, 0.2)" 
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to={secondaryCTALink}
                    className="inline-block py-3 px-8 border border-white text-white font-medium rounded-full hover:bg-white hover:bg-opacity-10 transition-colors"
                  >
                    {secondaryCTA}
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>

          {/* Hero image with 3D parallax effect */}
          <motion.div 
            className="lg:w-1/2 relative"
            variants={{
              hidden: { opacity: 0, x: 50 },
              visible: { 
                opacity: 1, 
                x: 0,
                transition: {
                  type: "spring",
                  stiffness: 100,
                  damping: 15,
                  delay: 0.4
                }
              }
            }}
          >
            <div className="relative w-full aspect-[4/3]">
              {/* Background elements */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-br from-[#1ee8a1]/30 to-blue-600/30 blur-[100px] rounded-full"
                style={{ 
                  scale: 0.8,
                  x: useTransform(mousePosition.x, [-0.5, 0.5], [15, -15]),
                  y: useTransform(mousePosition.y, [-0.5, 0.5], [15, -15]),
                }}
                animate={{
                  scale: [0.8, 0.85, 0.8],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              />
              
              {/* Main image */}
              <motion.div 
                className="w-full h-full rounded-lg overflow-hidden relative shadow-xl z-10"
                style={{
                  perspective: 1000,
                  y: useTransform(mousePosition.y, [-0.5, 0.5], [-10, 10]),
                  rotateX: useTransform(mousePosition.y, [-0.5, 0.5], [2, -2]),
                  rotateY: useTransform(mousePosition.x, [-0.5, 0.5], [-2, 2]),
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black opacity-50 z-10"></div>
                <motion.img 
                  src={imageUrl} 
                  alt="Data Analytics Dashboard" 
                  className="w-full h-full object-cover"
                  style={{
                    scale: 1.2,
                    x: useTransform(mousePosition.x, [-0.5, 0.5], [-10, 10]),
                    y: useTransform(mousePosition.y, [-0.5, 0.5], [-10, 10]),
                  }}
                />
                
                {/* Animated gradient border */}
                <motion.div 
                  className="absolute inset-0 rounded-lg z-20 pointer-events-none"
                  animate={{
                    boxShadow: [
                      "0 0 0 2px rgba(30, 232, 161, 0.3)",
                      "0 0 0 4px rgba(77, 171, 247, 0.3)",
                      "0 0 0 2px rgba(30, 232, 161, 0.3)",
                    ],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                ></motion.div>

                {/* Animated data points */}
                <div className="absolute inset-0 z-30">
                  {[
                    { left: '25%', top: '25%', size: 3, color: '#1ee8a1', delay: 0 },
                    { right: '25%', top: '33%', size: 2, color: 'rgb(96, 165, 250)', delay: 0.5 },
                    { right: '33%', bottom: '25%', size: 3, color: 'rgb(167, 139, 250)', delay: 1 },
                    { left: '33%', bottom: '33%', size: 2, color: '#1ee8a1', delay: 1.5 }
                  ].map((point, index) => (
                    <motion.div 
                      key={index}
                      className="absolute rounded-full"
                      style={{ 
                        left: point.left || 'auto',
                        right: point.right || 'auto',
                        top: point.top || 'auto',
                        bottom: point.bottom || 'auto',
                        width: `${point.size * 4}px`,
                        height: `${point.size * 4}px`,
                        background: point.color,
                        boxShadow: `0 0 ${point.size * 3}px ${point.color}`,
                        x: useTransform(mousePosition.x, [-0.5, 0.5], [-5, 5]),
                        y: useTransform(mousePosition.y, [-0.5, 0.5], [-5, 5]),
                      }}
                      animate={{ 
                        scale: [1, 1.5, 1], 
                        opacity: [0.7, 1, 0.7] 
                      }}
                      transition={{ 
                        repeat: Infinity, 
                        duration: 2 + Math.random(), 
                        delay: point.delay,
                        ease: "easeInOut" 
                      }}
                    ></motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Floating dashboard elements */}
              <motion.div 
                className="absolute -bottom-6 -right-6 w-2/3 bg-black bg-opacity-80 backdrop-blur-sm rounded-lg p-3 border border-gray-800 shadow-xl"
                style={{ 
                  x: useTransform(mousePosition.x, [-0.5, 0.5], [5, -5]),
                  y: useTransform(mousePosition.y, [-0.5, 0.5], [5, -5]),
                  rotateX: useTransform(mousePosition.y, [-0.5, 0.5], [1, -1]),
                  rotateY: useTransform(mousePosition.x, [-0.5, 0.5], [-1, 1]),
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="text-xs font-semibold text-[#1ee8a1]">Predictive Performance</div>
                  <div className="text-xs text-gray-400">+24.8%</div>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-[#1ee8a1]" 
                    initial={{ width: '0%' }}
                    animate={{ width: '70%' }}
                    transition={{ delay: 1.5, duration: 1 }}
                  ></motion.div>
                </div>
              </motion.div>

              <motion.div 
                className="absolute -top-6 -left-6 bg-black bg-opacity-80 backdrop-blur-sm rounded-lg p-4 border border-gray-800 shadow-xl"
                style={{ 
                  x: useTransform(mousePosition.x, [-0.5, 0.5], [-5, 5]),
                  y: useTransform(mousePosition.y, [-0.5, 0.5], [-5, 5]),
                  rotateX: useTransform(mousePosition.y, [-0.5, 0.5], [1, -1]),
                  rotateY: useTransform(mousePosition.x, [-0.5, 0.5], [-1, 1]),
                }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.5 }}
              >
                <div className="flex items-center space-x-2">
                  <motion.div 
                    className="w-3 h-3 rounded-full bg-[#1ee8a1]"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  ></motion.div>
                  <div className="text-sm font-semibold text-white">AI System Active</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Animated wave divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden -mb-1">
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 1440 320" 
          className="w-full"
          preserveAspectRatio="none"
        >
          <motion.path 
            fill="#ffffff" 
            fillOpacity="1" 
            d="M0,128L48,144C96,160,192,192,288,192C384,192,480,160,576,149.3C672,139,768,149,864,165.3C960,181,1056,203,1152,197.3C1248,192,1344,160,1392,144L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            initial={{ d: "M0,160L48,144C96,128,192,96,288,96C384,96,480,128,576,149.3C672,171,768,181,864,165.3C960,149,1056,107,1152,101.3C1248,96,1344,128,1392,144L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" }}
            animate={{ 
              d: [
                "M0,160L48,144C96,128,192,96,288,96C384,96,480,128,576,149.3C672,171,768,181,864,165.3C960,149,1056,107,1152,101.3C1248,96,1344,128,1392,144L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
                "M0,128L48,144C96,160,192,192,288,192C384,192,480,160,576,149.3C672,139,768,149,864,165.3C960,181,1056,203,1152,197.3C1248,192,1344,160,1392,144L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
              ]
            }}
            transition={{ 
              duration: 10,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut"
            }}
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroParallax;