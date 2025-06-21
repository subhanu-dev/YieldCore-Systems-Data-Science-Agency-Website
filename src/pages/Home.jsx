import React, { useRef, useEffect, useState, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  FiArrowRight, FiDatabase, FiBriefcase, FiTrendingUp, 
  FiLayers, FiCpu, FiBarChart2, FiActivity, FiHexagon,
  FiCode, FiPieChart, FiServer, FiGlobe
} from 'react-icons/fi';

// Import custom components with advanced animations
import Button from '../components/Button';
import GlowButton from '../components/GlowButton';
import LayeredBackground from '../components/LayeredBackground';
import Card3D from '../components/Card3D';
import HeroParallax from '../components/HeroParallax';
import ScrollAnimatedSection from '../components/ScrollAnimatedSection';
import AnimatedDataViz from '../components/AnimatedDataViz';
import MorphingBlob from '../components/MorphingBlob';
import TextGlitch from '../components/TextGlitch';
import AnimatedStatsSection from '../components/AnimatedStatsSection';
import TestimonialsCarousel from '../components/TestimonialsCarousel';

// Import technology and client logos
import TechLogos from '../components/TechLogos';
import ClientLogos from '../components/ClientLogos';
import TechStack from '../components/TechStack.jsx';

// Import animation utilities
import { 
  createParticles, 
  createMagneticEffect,
  createParallaxEffect, 
  createTypingEffect,
  createCircularProgress
} from '../utils/animationUtils';

// Lazy load the ParticleFlow component due to its size
const ParticleFlow = React.lazy(() => import('../components/ParticleFlow'));

const Home = () => {
  // References for scroll animations
  const sectionRef = useRef(null);
  const featureRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  // Parallax animations based on scroll
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.5, 0]);

  // Floating elements animation data
  const floatingElements = [
    { icon: FiDatabase, color: '#1ee8a1', delay: 0, top: '20%', left: '10%', animation: 'animate-float' },
    { icon: FiCpu, color: '#1ee8a1', delay: 1, top: '15%', right: '15%', animation: 'animate-float-slow' },
    { icon: FiBarChart2, color: '#1ee8a1', delay: 0.5, bottom: '20%', left: '15%', animation: 'animate-float-fast' },
    { icon: FiActivity, color: '#1ee8a1', delay: 1.5, bottom: '30%', right: '10%', animation: 'animate-float' },
    { icon: FiHexagon, color: '#1ee8a1', delay: 0.8, top: '40%', left: '20%', animation: 'animate-spin-slow' }
  ];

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

  // Statistics data
  const stats = [
    { value: '97%', label: 'Client Satisfaction' },
    { value: '150+', label: 'Projects Completed' },
    { value: '35+', label: 'Data Scientists' },
    { value: '12+', label: 'Industry Awards' }
  ];

  // Features data
  const features = [
    {
      icon: <FiDatabase className="text-[#1ee8a1]" />,
      title: 'Advanced Analytics',
      description: 'Transform raw data into actionable insights with our cutting-edge analytics solutions.'
    },
    {
      icon: <FiCpu className="text-[#1ee8a1]" />,
      title: 'Machine Learning',
      description: 'Build intelligent systems that learn and adapt using our proven ML algorithms.'
    },
    {
      icon: <FiLayers className="text-[#1ee8a1]" />,
      title: 'Data Architecture',
      description: 'Design scalable data infrastructure that grows with your business needs.'
    },
    {
      icon: <FiBriefcase className="text-[#1ee8a1]" />,
      title: 'Strategy Consulting',
      description: 'Develop data-driven strategies to gain competitive advantage in your industry.'
    },
    {
      icon: <FiBarChart2 className="text-[#1ee8a1]" />,
      title: 'Predictive Modeling',
      description: 'Forecast trends and behaviors to make proactive business decisions.'
    },
    {
      icon: <FiTrendingUp className="text-[#1ee8a1]" />,
      title: 'Performance Optimization',
      description: 'Enhance operational efficiency through data-powered process improvements.'
    }
  ];

  // State for managing animations
  const [isHeroInView, setIsHeroInView] = useState(false);
  const heroRef = useRef(null);
  const particlesRef = useRef(null);
  const magneticBtnRef = useRef(null);
  const parallaxItemsRef = useRef([]);
  const typingTextRef = useRef(null);
  const techSectionRef = useRef(null);
  const progressRefs = useRef([]);
  
  // Initialize animations when component mounts
  useEffect(() => {
    // Create particles effect
    let cleanupParticles;
    if (particlesRef.current) {
      cleanupParticles = createParticles(particlesRef.current, {
        count: window.innerWidth < 768 ? 15 : 30,
        colorBase: '#1ee8a1'
      });
    }
    
    // Create magnetic effect on CTA button
    let cleanupMagnetic;
    if (magneticBtnRef.current) {
      cleanupMagnetic = createMagneticEffect(magneticBtnRef.current, {
        intensity: 0.3
      });
    }
    
    // Create parallax effect
    let cleanupParallax;
    if (parallaxItemsRef.current.length > 0) {
      const validElements = parallaxItemsRef.current.filter(el => el !== null);
      cleanupParallax = createParallaxEffect(validElements, {
        speedFactor: 0.05
      });
    }
    
    // Create typing effect
    let cleanupTyping;
    if (typingTextRef.current) {
      cleanupTyping = createTypingEffect(typingTextRef.current, [
        'Data Science', 
        'Machine Learning',
        'Artificial Intelligence',
        'Predictive Analytics'
      ], {
        typingSpeed: 80,
        delayAfterType: 1500,
        cursor: true,
        cursorChar: '|',
        cursorBlinkSpeed: 700
      });
    }
    
    // Create circular progress indicators
    if (progressRefs.current.length > 0) {
      progressRefs.current.forEach((ref, index) => {
        if (ref) {
          const values = [92, 87, 95, 89];
          createCircularProgress(ref, values[index % values.length]);
        }
      });
    }
    
    // Observer for hero section
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsHeroInView(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );
    
    if (heroRef.current) {
      observer.observe(heroRef.current);
    }
    
    // Cleanup functions
    return () => {
      if (cleanupParticles) cleanupParticles();
      if (cleanupMagnetic) cleanupMagnetic();
      if (cleanupParallax) cleanupParallax();
      if (cleanupTyping) cleanupTyping();
      if (heroRef.current) observer.unobserve(heroRef.current);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section ref={heroRef} className="pt-32 pb-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Modern animated grid pattern */}
          <div className="absolute inset-0 animated-grid opacity-10"></div>
          
          {/* Dynamic particle system */}
          <Suspense fallback={<div className="particles-container"></div>}>
            <ParticleFlow 
              particleCount={80}
              particleColor="#1ee8a1"
              particleSize={3}
              particleSpeed={1}
              interactive={true}
              connectionRadius={150}
              connectionColor="#1ee8a1"
            />
          </Suspense>

          {/* Animated gradient blobs */}
          <div className="absolute top-1/4 -right-48 w-96 h-96 bg-[#1ee8a1] rounded-full opacity-20 blur-[100px] animate-pulse-slow"></div>
          <div className="absolute -bottom-48 -left-48 w-96 h-96 bg-gradient-to-br from-[#1ee8a1] to-blue-500 opacity-10 blur-[120px] animate-pulse-slow"></div>
          
          {/* Data flow patterns */}
          <div className="absolute inset-0 data-flow opacity-5"></div>
          
          {/* Floating elements with advanced animations */}
          <AnimatePresence>
            {isHeroInView && floatingElements.map((el, index) => (
              <motion.div
                key={index}
                className="absolute z-10"
                style={{
                  top: el.top || 'auto',
                  left: el.left || 'auto', 
                  right: el.right || 'auto', 
                  bottom: el.bottom || 'auto'
                }}
                initial={{ opacity: 0, scale: 0, rotate: -20 }}
                animate={{ 
                  opacity: 0.8, 
                  scale: 1,
                  rotate: 0,
                  filter: "drop-shadow(0 0 8px rgba(30, 232, 161, 0.3))"
                }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ 
                  delay: el.delay, 
                  duration: 0.8,
                  type: "spring",
                  stiffness: 100,
                  damping: 10
                }}
              >
                <div className={`${el.animation} text-4xl text-[#1ee8a1]`}>
                  <el.icon size={36} color={el.color} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Advanced animated circling particles with glow */}
          <div className="absolute top-1/4 left-1/4 w-64 h-64">
            <div className="absolute w-4 h-4 bg-[#1ee8a1] rounded-full animate-orbit" 
              style={{ boxShadow: "0 0 10px rgba(30, 232, 161, 0.5)" }}></div>
          </div>
          <div className="absolute bottom-1/4 right-1/4 w-48 h-48">
            <div className="absolute w-3 h-3 bg-[#1ee8a1] rounded-full animate-orbit-reverse"
              style={{ boxShadow: "0 0 10px rgba(30, 232, 161, 0.5)" }}></div>
          </div>
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            className="flex flex-col lg:flex-row items-center justify-between gap-12"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="lg:w-1/2">
              <motion.div
                variants={containerVariants}
                className="space-y-6"
              >
                <motion.span 
                  variants={itemVariants} 
                  className="inline-block px-4 py-2 bg-gradient-to-r from-[#1ee8a1] to-[#4dabf7] bg-opacity-20 text-white rounded-full text-sm font-medium mb-2 pulse-glow"
                >
                  Leading Data Science & AI Services
                </motion.span>
                
                <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  Transform Your Business Through{" "}
                  <motion.div 
                    className="inline-block relative"
                    animate={{
                      filter: ["drop-shadow(0 0 8px rgba(30, 232, 161, 0))", "drop-shadow(0 0 8px rgba(30, 232, 161, 0.5))", "drop-shadow(0 0 8px rgba(30, 232, 161, 0))"]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                  >
                    <div className="relative z-10 min-h-[1.2em]" style={{ minWidth: "280px" }}>
                      <span ref={typingTextRef} className="inline-block text-white font-bold bg-gradient-to-r from-[#1ee8a1] to-[#4dabf7] text-transparent bg-clip-text">Data Science</span>
                    </div>
                    <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 358 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3 9C118.957 4.47226 242.456 3 355 3" stroke="url(#gradient-line)" strokeWidth="6" strokeLinecap="round" className="svg-path-draw"/>
                      <defs>
                        <linearGradient id="gradient-line" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#1ee8a1" />
                          <stop offset="50%" stopColor="#4dabf7" />
                          <stop offset="100%" stopColor="#1ee8a1" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </motion.div>
                </motion.h1>
                
                <motion.p 
                  variants={itemVariants} 
                  className="text-xl text-gray-300 max-w-lg"
                  ref={el => parallaxItemsRef.current[0] = el}
                  data-speed="0.03"
                >
                  Unlock the power of your data with our expert data science and AI solutions. From advanced analytics to machine learning, we help businesses make smarter decisions.
                </motion.p>
                
                <motion.div 
                  variants={itemVariants} 
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <div ref={magneticBtnRef}>
                    <Button 
                      to="/contact" 
                      variant="primary" 
                      size="lg" 
                      className="btn-3d bg-[#1ee8a1] text-black hover:bg-opacity-90 group flex items-center spotlight"
                    >
                      Get Started
                      <motion.div
                        animate={{
                          x: [0, 5, 0],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          repeatType: "reverse"
                        }}
                      >
                        <FiArrowRight className="ml-2" />
                      </motion.div>
                    </Button>
                  </div>
                  <Button 
                    to="/services" 
                    variant="outline" 
                    size="lg" 
                    className="border-white text-white hover:bg-white hover:bg-opacity-10 transition-all duration-300"
                  >
                    Our Services
                  </Button>
                </motion.div>
              </motion.div>
            </div>

            <motion.div 
              className="lg:w-1/2 relative"
              variants={itemVariants}
            >
              {/* Hero image/graphic with animations */}
              <div className="relative w-full aspect-[4/3]">
                {/* Main image */}
                <motion.div 
                  className="w-full h-full rounded-lg overflow-hidden relative shadow-xl"
                  animate={{ y: [0, -10, 0] }} 
                  transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black opacity-50 z-10"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80" 
                    alt="Data Analytics Dashboard" 
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Overlay with animated gradient border */}
                  <div className="absolute inset-0 rounded-lg z-20">
                    <div className="absolute inset-0 rounded-lg overflow-hidden">
                      <div className="absolute inset-[2px] rounded-md bg-gray-900 z-10"></div>
                      <div className="absolute -inset-[10px] bg-gradient-to-r from-[#1ee8a1] to-blue-500 animate-spin-slow opacity-70 blur-sm"></div>
                    </div>
                  </div>

                  {/* Animated data points */}
                  <div className="absolute inset-0 z-30">
                    <motion.div 
                      className="absolute top-1/4 left-1/4 w-3 h-3 bg-[#1ee8a1] rounded-full"
                      animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
                      transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    ></motion.div>
                    <motion.div 
                      className="absolute top-1/3 right-1/4 w-2 h-2 bg-blue-400 rounded-full"
                      animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
                      transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut", delay: 0.5 }}
                    ></motion.div>
                    <motion.div 
                      className="absolute bottom-1/4 right-1/3 w-3 h-3 bg-purple-400 rounded-full"
                      animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
                      transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 1 }}
                    ></motion.div>
                    <motion.div 
                      className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-[#1ee8a1] rounded-full"
                      animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
                      transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut", delay: 1.5 }}
                    ></motion.div>
                  </div>
                </motion.div>

                {/* Floating dashboard elements */}
                <motion.div 
                  className="absolute -bottom-6 -right-6 w-2/3 bg-black bg-opacity-80 backdrop-blur-sm rounded-lg p-3 border border-gray-800 shadow-xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-xs font-semibold text-[#1ee8a1]">Predictive Performance</div>
                    <div className="text-xs text-gray-400">+24.8%</div>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-[#1ee8a1]" 
                      style={{ width: '70%' }}
                      initial={{ width: '0%' }}
                      animate={{ width: '70%' }}
                      transition={{ delay: 1, duration: 1.5 }}
                    ></motion.div>
                  </div>
                </motion.div>

                <motion.div 
                  className="absolute -top-6 -left-6 bg-black bg-opacity-80 backdrop-blur-sm rounded-lg p-4 border border-gray-800 shadow-xl"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                >
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-[#1ee8a1] animate-pulse"></div>
                    <div className="text-sm font-semibold text-white">AI System Active</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div 
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            {stats.map((stat, index) => (
              <div key={index} className="p-4 backdrop-blur-sm bg-white bg-opacity-5 rounded-lg border border-gray-800">
                <motion.div 
                  className="text-3xl md:text-4xl font-bold text-[#1ee8a1] mb-2"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 + index * 0.2, duration: 0.5 }}
                >
                  {stat.value}
                </motion.div>
                <div className="text-sm text-gray-300">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Animated wave divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden -mb-1">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full">
            <path fill="#ffffff" fillOpacity="1" d="M0,128L48,144C96,160,192,192,288,192C384,192,480,160,576,149.3C672,139,768,149,864,165.3C960,181,1056,203,1152,197.3C1248,192,1344,160,1392,144L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>
        </div>
      </section>

      {/* Services/Features Section */}
      <ScrollAnimatedSection
        ref={featureRef}
        title="Data Science Solutions for Every Industry"
        subtitle="Our Services"
        description="Our comprehensive data services are designed to solve complex business challenges through cutting-edge technologies and methodologies."
        background="bg-white"
        titleColor="text-gray-900"
        subtitleColor="text-[#1ee8a1]"
        descriptionColor="text-gray-600"
        animationType="stagger"
        withBlobAnimation={true}
      >
        <div className="container-custom">

          {/* Features grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card3D
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg border border-transparent hover:border-[#1ee8a1] transition-all group relative overflow-hidden"
                depth={0.5}
                rotationIntensity={0.6}
                shadow={true}
                glare={true}
                border={true}
                borderColor="#1ee8a1"
                autoRotate={false}
              >
                {/* Background effects */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white to-transparent opacity-20"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-[#1ee8a1] via-transparent to-transparent opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
                </div>
                
                {/* Feature icon with advanced animation */}
                <motion.div 
                  className="inline-flex items-center justify-center w-16 h-16 rounded-xl mb-6 bg-gradient-to-br from-[#1ee8a1] to-[#4dabf7] bg-opacity-10 text-2xl relative overflow-hidden"
                  initial={{ borderRadius: "0.75rem" }}
                  whileHover={{ 
                    borderRadius: "1.5rem 0.5rem 1.5rem 0.5rem",
                    rotate: [0, 5, -5, 0],
                    transition: { duration: 0.5 }
                  }}
                >
                  <div className="absolute inset-0 bg-white opacity-90"></div>
                  <motion.div 
                    className="relative z-10"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  >
                    {feature.icon}
                  </motion.div>
                  
                  {/* Pulsing ring effect */}
                  <div className="absolute inset-0 border-2 border-[#1ee8a1] opacity-0 group-hover:opacity-100 rounded-xl group-hover:rounded-[1.5rem_0.5rem_1.5rem_0.5rem] transition-all duration-500"></div>
                </motion.div>
                
                {/* Feature content with reveal animation */}
                <h3 className="text-xl font-bold mb-3 group-hover:text-[#1ee8a1] transition-colors relative overflow-hidden">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600">
                  {feature.description}
                </p>
                
                {/* Arrow icon with enhanced hover animation */}
                <div className="mt-6 text-[#1ee8a1] opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all flex items-center font-medium">
                  <span className="mr-2">Learn more</span>
                  <motion.div
                    animate={{ x: 0 }}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <FiArrowRight />
                  </motion.div>
                </div>
              </Card3D>
            ))}
          </div>
        </div>
      </ScrollAnimatedSection>

      {/* How We Work Section with Animated Process */}
      <ScrollAnimatedSection
        title="How We Transform Your Data"
        subtitle="Our Process"
        description="Our proven methodology ensures we deliver exceptional results while keeping you involved at every stage."
        background="bg-gray-50"
        titleColor="text-gray-900"
        subtitleColor="text-white"
        descriptionColor="text-gray-600"
        accentColor="#1ee8a1"
        animationType="slide"
        withGridPattern={true}
      >
        <div className="container-custom">

          {/* Process steps with 3D effect */}
          <div className="relative max-w-5xl mx-auto">
            {/* Connection line with animation */}
            <motion.div 
              className="absolute top-1/4 left-1/2 h-3/4 w-1 bg-gradient-to-b from-[#1ee8a1] to-[#4dabf7] transform -translate-x-1/2 hidden md:block"
              initial={{ height: 0 }}
              whileInView={{ height: "75%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            ></motion.div>
            
            {/* Process steps */}
            {[
              {
                number: "01",
                title: "Discovery & Analysis",
                description: "We begin by understanding your business objectives and analyzing your existing data landscape.",
                icon: <FiDatabase size={20} />
              },
              {
                number: "02",
                title: "Strategy Development",
                description: "Our experts develop a tailored data strategy aligned with your specific business goals.",
                icon: <FiPieChart size={20} />
              },
              {
                number: "03",
                title: "Implementation",
                description: "We build and deploy custom data solutions using cutting-edge technologies and methodologies.",
                icon: <FiServer size={20} />
              },
              {
                number: "04",
                title: "Continuous Optimization",
                description: "We monitor, refine, and optimize your data systems to ensure ongoing performance and ROI.",
                icon: <FiGlobe size={20} />
              }
            ].map((step, index) => (
              <motion.div 
                key={index}
                className={`flex items-start gap-8 mb-16 last:mb-0 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
                initial={{ 
                  opacity: 0, 
                  x: index % 2 === 0 ? -50 : 50,
                  y: 20
                }}
                whileInView={{ 
                  opacity: 1, 
                  x: 0,
                  y: 0
                }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.2,
                  type: "spring",
                  stiffness: 50
                }}
              >
                {/* Step number with enhanced animation */}
                <motion.div 
                  className="hidden md:flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#1ee8a1] to-[#4dabf7] text-white text-xl font-bold z-10 shadow-lg flex-shrink-0 overflow-hidden relative"
                  whileHover={{ 
                    scale: 1.1,
                    boxShadow: "0 0 20px rgba(30, 232, 161, 0.5)"
                  }}
                  ref={el => progressRefs.current[index] = el}
                >
                  {/* Step icon with overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-white">{step.icon}</div>
                  </div>
                  
                  <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
                    {step.number}
                  </div>
                </motion.div>
                
                {/* Step content with enhanced design */}
                <motion.div 
                  className={`bg-white p-8 rounded-xl shadow-xl border border-gray-100 flex-1 md:max-w-[calc(50%-3rem)] relative card-3d ${index % 2 === 0 ? 'md:text-right' : ''}`}
                  whileHover={{ 
                    y: -5,
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                  }}
                  viewport={{ once: true }}
                >
                  {/* Hover gradient effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#1ee8a1] via-transparent to-transparent opacity-0 hover:opacity-5 transition-opacity duration-300 rounded-xl"></div>
                  
                  {/* Mobile step number */}
                  <div className="md:hidden absolute -top-4 -left-4 w-14 h-14 rounded-full bg-gradient-to-br from-[#1ee8a1] to-[#4dabf7] text-white text-lg font-bold flex items-center justify-center shadow-lg">
                    {step.number}
                  </div>
                  
                  <motion.h3 
                    className="text-xl font-bold mb-3 mt-2 flex items-center gap-2"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                  >
                    {index % 2 !== 0 && <span className="md:hidden">{step.icon}</span>}
                    <span>{step.title}</span>
                    {index % 2 === 0 && <span className="md:hidden">{step.icon}</span>}
                  </motion.h3>
                  
                  <motion.p 
                    className="text-gray-600"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.2 + 0.5 }}
                  >
                    {step.description}
                  </motion.p>
                  
                  {/* Progress indicator */}
                  <motion.div 
                    className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#1ee8a1] to-[#4dabf7] rounded-b-xl"
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.2 + 0.7 }}
                  ></motion.div>
                </motion.div>
                
                {/* Empty space for alignment in mobile */}
                <div className="hidden md:block flex-1 md:max-w-[calc(50%-3rem)]"></div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Animated elements */}
        <div className="absolute top-1/3 left-10 w-20 h-20 bg-[#1ee8a1] opacity-10 rounded-full animate-float-slow"></div>
        <div className="absolute bottom-1/4 right-10 w-32 h-32 bg-[#1ee8a1] opacity-5 rounded-full animate-float"></div>
      </ScrollAnimatedSection>

      {/* Client Logos Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-gray-600">Trusted by industry leaders worldwide</span>
              <h3 className="text-2xl font-bold mt-2">Our Clients</h3>
            </motion.div>
          </div>

          {/* Scrolling logo marquee */}
          <div className="w-full overflow-hidden">
            <div className="animate-slide inline-flex whitespace-nowrap">
              <ClientLogos />
              <ClientLogos />
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-gray-600">Built with cutting-edge technology</span>
              <h3 className="text-2xl font-bold mt-2">Our Tech Stack</h3>
            </motion.div>
          </div>

          {/* Scrolling logo marquee (reverse direction) */}
          <div className="w-full overflow-hidden">
            <div className="animate-slide inline-flex whitespace-nowrap" style={{ animationDirection: 'reverse' }}>
              <TechLogos />
              <TechLogos />
            </div>
          </div>
        </div>
      </section>

      {/* Advanced CTA Section with modern animations */}
      <section 
        className="py-20 bg-white"
        ref={techSectionRef}
      >
        <div className="container-custom">
          <motion.div 
            className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white rounded-2xl overflow-hidden shadow-2xl relative"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            whileHover={{ 
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.4)"
            }}
          >
            {/* Advanced animated background elements */}
            <div className="absolute inset-0 overflow-hidden">
              {/* Dynamic gradient background */}
              <div className="absolute inset-0 moving-gradient"></div>
              
              {/* Advanced particle effects */}
              <div className="particles-container"></div>
              
              {/* Glowing orbs */}
              <div className="absolute top-0 right-0 w-1/2 h-full bg-[#1ee8a1] opacity-20 blur-[120px] animate-pulse-slow"></div>
              <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-blue-500 opacity-20 blur-[100px] animate-pulse-slow"></div>
              
              {/* Data flow pattern */}
              <div className="absolute inset-0 data-flow opacity-10"></div>
              
              {/* Dark overlay gradient */}
              <div className="absolute bottom-0 left-0 w-full h-2/3 bg-gradient-to-t from-black to-transparent"></div>
              
              {/* Animated borders and shapes */}
              <motion.div 
                className="absolute top-1/4 right-1/4 w-24 h-24 border-2 border-[#1ee8a1] border-opacity-30 rounded-full"
                animate={{ 
                  rotate: [0, 360],
                  boxShadow: [
                    "0 0 0 0 rgba(30, 232, 161, 0)",
                    "0 0 0 10px rgba(30, 232, 161, 0.1)",
                    "0 0 0 0 rgba(30, 232, 161, 0)"
                  ]
                }} 
                transition={{ 
                  rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                  boxShadow: { duration: 2, repeat: Infinity }
                }}
              ></motion.div>
              
              <motion.div 
                className="absolute bottom-1/3 left-1/4 w-16 h-16 border border-white border-opacity-20 rounded-full"
                animate={{ rotate: [0, -360] }} 
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              ></motion.div>
              
              <motion.div 
                className="absolute top-1/3 left-1/5 w-32 h-32 border-2 border-[#1ee8a1] border-opacity-10 rounded-none"
                animate={{ 
                  rotate: [0, 90, 180, 270, 360],
                  borderRadius: ["0%", "50%", "0%", "50%", "0%"]
                }} 
                transition={{ 
                  duration: 20, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
              ></motion.div>
              
              {/* Data points and connections */}
              <div className="absolute inset-0 hidden md:block">
                {[1, 2, 3, 4, 5, 6].map((_, index) => {
                  const x = Math.floor(Math.random() * 90) + 5; // 5-95%
                  const y = Math.floor(Math.random() * 90) + 5; // 5-95%
                  return (
                    <motion.div 
                      key={index}
                      className="absolute w-2 h-2 bg-[#1ee8a1] rounded-full"
                      style={{ left: `${x}%`, top: `${y}%` }}
                      animate={{ 
                        scale: [1, 1.5, 1],
                        opacity: [0.4, 0.8, 0.4],
                        boxShadow: [
                          "0 0 0 0 rgba(30, 232, 161, 0)",
                          "0 0 0 4px rgba(30, 232, 161, 0.1)",
                          "0 0 0 0 rgba(30, 232, 161, 0)"
                        ]
                      }}
                      transition={{ 
                        duration: 3 + index,
                        repeat: Infinity,
                        repeatType: "reverse"
                      }}
                    ></motion.div>
                  );
                })}
              </div>
            </div>

            <div className="relative z-10 py-16 px-8 md:px-16 lg:px-24 flex flex-col items-center text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.2,
                  type: "spring",
                  stiffness: 50
                }}
              >
                <motion.span 
                  className="inline-block px-4 py-2 bg-gradient-to-r from-[#1ee8a1] to-[#4dabf7] text-white rounded-full text-sm font-bold mb-6 pulse-glow"
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 0 15px rgba(30, 232, 161, 0.7)"
                  }}
                >
                  Get Started Today
                </motion.span>
                
                <motion.h2 
                  className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-gradient"
                  animate={{
                    filter: ["drop-shadow(0 0 8px rgba(30, 232, 161, 0))", "drop-shadow(0 0 8px rgba(30, 232, 161, 0.3))", "drop-shadow(0 0 8px rgba(30, 232, 161, 0))"]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  Ready to Transform Your Business with Data?
                </motion.h2>
                
                <motion.p 
                  className="text-lg text-gray-300 max-w-2xl mx-auto mb-10"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  Schedule a consultation with our experts and discover how our data science solutions can help you achieve your business objectives.
                </motion.p>
                
                <motion.div 
                  className="flex flex-col sm:flex-row gap-6 justify-center items-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  {/* Primary CTA with advanced effects */}
                  <motion.div
                    whileHover={{ 
                      scale: 1.05,
                      transition: { duration: 0.2 }
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button 
                      to="/contact" 
                      variant="primary" 
                      size="lg" 
                      className="bg-gradient-to-r from-[#1ee8a1] to-[#4dabf7] text-white hover:shadow-lg hover:shadow-[#1ee8a1]/20 btn-3d spotlight flex items-center font-bold"
                    >
                      <span>Schedule a Free Consultation</span>
                      <motion.div
                        animate={{
                          x: [0, 5, 0],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          repeatType: "reverse"
                        }}
                      >
                        <FiArrowRight className="ml-2" />
                      </motion.div>
                    </Button>
                  </motion.div>
                  
                  {/* Secondary CTA with subtle effects */}
                  <motion.div
                    whileHover={{ 
                      scale: 1.05,
                      transition: { duration: 0.2 }
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button 
                      to="/case-studies" 
                      variant="outline" 
                      size="lg" 
                      className="border-white text-white hover:bg-white hover:bg-opacity-10 backdrop-blur-sm"
                    >
                      View Case Studies
                    </Button>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Home;