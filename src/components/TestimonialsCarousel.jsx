import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiStar, FiMessageSquare } from 'react-icons/fi';

/**
 * TestimonialsCarousel - Animated testimonials display with carousel
 * 
 * @param {Object} props
 * @param {Array} props.testimonials - Array of testimonial objects
 * @param {boolean} props.autoPlay - Enable automatic sliding
 * @param {number} props.interval - Time between slides in ms
 * @param {string} props.accentColor - Primary color for highlights
 */
const TestimonialsCarousel = ({
  testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      position: "CTO at TechGlobal",
      company: "TechGlobal Inc.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      content: "The data insights provided by DS Agency transformed our business strategy completely. Their machine learning models helped us predict customer behavior with remarkable accuracy.",
      rating: 5
    },
    {
      id: 2,
      name: "Michael Chen",
      position: "Director of Analytics",
      company: "Fusion Networks",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      content: "We've worked with several data science consultants before, but the team at DS Agency stands out for their expertise and ability to translate complex data into actionable business insights.",
      rating: 5
    },
    {
      id: 3,
      name: "Elena Rodriguez",
      position: "CEO",
      company: "InnovateTech Solutions",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
      content: "The predictive models developed by DS Agency increased our operational efficiency by 47%. Their team was professional, responsive, and genuinely committed to our success.",
      rating: 5
    },
    {
      id: 4,
      name: "David Patel",
      position: "Head of Operations",
      company: "LogistiCorp",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2.25&w=256&h=256&q=80",
      content: "Implementing the data strategy from DS Agency resulted in a 32% reduction in costs and a significant boost in our decision-making capabilities. They're true partners in our growth.",
      rating: 4
    },
  ],
  autoPlay = true,
  interval = 5000,
  accentColor = '#1ee8a1'
}) => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  
  // Automatic carousel
  useEffect(() => {
    if (!autoPlay || isPaused) return;
    
    const timer = setTimeout(() => {
      setDirection(1);
      setCurrent((prevCurrent) => (prevCurrent + 1) % testimonials.length);
    }, interval);
    
    return () => clearTimeout(timer);
  }, [current, autoPlay, interval, testimonials.length, isPaused]);
  
  // Handle navigation
  const handleNext = () => {
    setDirection(1);
    setCurrent((prevCurrent) => (prevCurrent + 1) % testimonials.length);
  };
  
  const handlePrev = () => {
    setDirection(-1);
    setCurrent((prevCurrent) => 
      prevCurrent === 0 ? testimonials.length - 1 : prevCurrent - 1
    );
  };
  
  // Animation variants
  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 500 : -500,
      opacity: 0,
      scale: 0.9,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 },
        scale: { type: "spring", stiffness: 100, damping: 15 }
      }
    },
    exit: (direction) => ({
      x: direction > 0 ? -500 : 500,
      opacity: 0,
      scale: 0.9,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 },
        scale: { duration: 0.4 }
      }
    })
  };
  
  return (
    <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 overflow-hidden opacity-40">
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Quote marks pattern */}
          <pattern id="quotePattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <path 
              d="M10,0 L12,6 L18,8 L12,10 L10,16 L8,10 L2,8 L8,6 Z" 
              fill="none" 
              stroke={accentColor} 
              strokeWidth="0.5" 
              opacity="0.2"
            />
          </pattern>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#quotePattern)" />
        </svg>
      </div>
      
      {/* Large quote icon */}
      <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4">
        <FiMessageSquare size={140} color={accentColor} />
      </div>
      
      {/* Carousel */}
      <div 
        className="relative overflow-hidden h-[400px] md:h-[320px]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute w-full h-full"
          >
            <TestimonialCard 
              testimonial={testimonials[current]} 
              accentColor={accentColor}
            />
          </motion.div>
        </AnimatePresence>
      </div>
      
      {/* Navigation buttons */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
        {testimonials.map((_, index) => (
          <motion.button
            key={index}
            className={`w-2 h-2 rounded-full ${
              current === index ? 'bg-white' : 'bg-white bg-opacity-30'
            }`}
            onClick={() => {
              setDirection(index > current ? 1 : -1);
              setCurrent(index);
            }}
            whileHover={{ scale: 1.5 }}
            style={current === index ? { backgroundColor: accentColor } : {}}
          />
        ))}
      </div>
      
      {/* Arrow controls */}
      <button 
        className="absolute top-1/2 -translate-y-1/2 left-0 md:-left-12 w-10 h-10 flex items-center justify-center rounded-full bg-white bg-opacity-80 hover:bg-opacity-100 shadow-md transition-all duration-200 z-10"
        onClick={handlePrev}
        aria-label="Previous testimonial"
      >
        <motion.div
          whileHover={{ x: -2 }}
          whileTap={{ scale: 0.9 }}
        >
          <FiChevronLeft size={24} style={{ color: accentColor }} />
        </motion.div>
      </button>
      
      <button 
        className="absolute top-1/2 -translate-y-1/2 right-0 md:-right-12 w-10 h-10 flex items-center justify-center rounded-full bg-white bg-opacity-80 hover:bg-opacity-100 shadow-md transition-all duration-200 z-10"
        onClick={handleNext}
        aria-label="Next testimonial"
      >
        <motion.div
          whileHover={{ x: 2 }}
          whileTap={{ scale: 0.9 }}
        >
          <FiChevronRight size={24} style={{ color: accentColor }} />
        </motion.div>
      </button>
    </div>
  );
};

/**
 * TestimonialCard - Individual testimonial display
 */
const TestimonialCard = ({ testimonial, accentColor }) => {
  return (
    <div className="bg-white rounded-xl shadow-xl p-8 h-full flex flex-col">
      {/* Top section with avatar and company info */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6">
        <div className="flex items-center mb-4 sm:mb-0">
          <motion.div 
            className="w-14 h-14 rounded-full overflow-hidden mr-4 border-2"
            style={{ borderColor: accentColor }}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <img 
              src={testimonial.avatar} 
              alt={testimonial.name} 
              className="w-full h-full object-cover"
            />
          </motion.div>
          
          <div>
            <motion.h3 
              className="font-bold text-gray-900"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              {testimonial.name}
            </motion.h3>
            
            <motion.div
              className="text-sm text-gray-600"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              {testimonial.position}, {testimonial.company}
            </motion.div>
          </div>
        </div>
        
        {/* Rating */}
        <motion.div 
          className="flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          {[...Array(5)].map((_, i) => (
            <FiStar 
              key={i} 
              size={18} 
              className={i < testimonial.rating ? "fill-current" : ""}
              style={{ color: accentColor }} 
            />
          ))}
        </motion.div>
      </div>
      
      {/* Testimonial content */}
      <motion.div 
        className="relative flex-grow"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        {/* Quote mark */}
        <svg 
          className="absolute -top-2 -left-2 w-8 h-8 opacity-20"
          viewBox="0 0 24 24"
          fill="none"
          stroke={accentColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M10 11h-4a1 1 0 0 1 -1 -1v-3a1 1 0 0 1 1 -1h3a1 1 0 0 1 1 1v6c0 2.667 -1.333 4.333 -4 5"></path>
          <path d="M19 11h-4a1 1 0 0 1 -1 -1v-3a1 1 0 0 1 1 -1h3a1 1 0 0 1 1 1v6c0 2.667 -1.333 4.333 -4 5"></path>
        </svg>
        
        <p className="text-gray-600 italic pl-6">
          {testimonial.content}
        </p>
      </motion.div>
    </div>
  );
};

export default TestimonialsCarousel;