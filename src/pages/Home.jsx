import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useInView, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import ServiceCard from '../components/ServiceCard';
import Testimonial from '../components/Testimonial';
import BlogCard from '../components/BlogCard';
import ImageLoader from '../components/ImageLoader';
import { FiChevronRight, FiArrowRight, FiDatabase, FiBarChart2, FiPieChart, FiCpu, FiTrendingUp } from 'react-icons/fi';

// Animated Background Shapes Component
const AnimatedShapes = () => (
  <div className="absolute inset-0 overflow-hidden -z-10">
    {/* Large gradient blob */}
    <motion.div
      className="absolute -top-40 -right-40 w-96 h-96 bg-primary-300 rounded-full opacity-20 blur-[100px]"
      animate={{
        x: [0, 30, 0],
        y: [0, -30, 0],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
    
    {/* Medium gradient blob */}
    <motion.div
      className="absolute top-1/3 -left-20 w-72 h-72 bg-purple-300 rounded-full opacity-20 blur-[80px]"
      animate={{
        x: [0, -30, 0],
        y: [0, 30, 0],
      }}
      transition={{
        duration: 15,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 1,
      }}
    />
    
    {/* Small gradient blob */}
    <motion.div
      className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-200 rounded-full opacity-20 blur-[60px]"
      animate={{
        x: [0, 40, 0],
        y: [0, 40, 0],
      }}
      transition={{
        duration: 18,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 2,
      }}
    />

    {/* Grid pattern */}
    <div
      className="absolute inset-0 opacity-[0.03]"
      style={{
        backgroundImage:
          "linear-gradient(to right, #6b7280 1px, transparent 1px), linear-gradient(to bottom, #6b7280 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    />
  </div>
);

// Data visualization animation
const DataVisualizationAnimation = () => (
  <motion.div 
    className="relative z-10 rounded-2xl overflow-hidden shadow-2xl"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.3 }}
  >
    <div className="relative">
      <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary-300 rounded-lg opacity-30 animate-pulse"></div>
      <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-primary-400 rounded-full opacity-30 animate-pulse delay-300"></div>
      
      <div className="bg-gradient-to-br from-primary-800 to-primary-900 p-8 rounded-2xl shadow-lg relative">
        <div className="grid grid-cols-3 gap-4 mb-6">
          {/* Animated chart bars */}
          <div>
            <div className="h-32 rounded-md overflow-hidden bg-primary-700/50 relative">
              {[65, 40, 85, 30, 60].map((height, index) => (
                <motion.div
                  key={index}
                  className="absolute bottom-0 w-3 bg-primary-400"
                  style={{ left: `${index * 6 + 4}px`, height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{
                    duration: 1,
                    delay: 0.2 * index,
                    ease: "easeOut",
                  }}
                />
              ))}
            </div>
            <div className="mt-2 text-center text-white font-medium text-xs">Sales Data</div>
          </div>
          
          {/* Animated line graph */}
          <div>
            <div className="h-32 rounded-md overflow-hidden bg-primary-700/50 relative">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <motion.path
                  d="M0,50 C20,30 40,70 60,40 S80,50 100,30"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
                <motion.path
                  d="M0,70 C20,60 40,90 60,60 S80,60 100,50"
                  fill="none"
                  stroke="#818cf8"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2.2, delay: 0.3, ease: "easeInOut" }}
                />
              </svg>
            </div>
            <div className="mt-2 text-center text-white font-medium text-xs">User Growth</div>
          </div>
          
          {/* Animated donut chart */}
          <div>
            <div className="h-32 rounded-md overflow-hidden bg-primary-700/50 flex items-center justify-center">
              <motion.svg
                width="70"
                height="70"
                viewBox="0 0 100 100"
                initial={{ rotate: -90 }}
                animate={{ rotate: 270 }}
                transition={{ duration: 2, ease: "easeInOut" }}
              >
                <motion.circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="transparent"
                  stroke="#38bdf8"
                  strokeWidth="15"
                  strokeDasharray="251"
                  initial={{ strokeDashoffset: 251 }}
                  animate={{ strokeDashoffset: 75 }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="transparent"
                  stroke="#818cf8"
                  strokeWidth="15"
                  strokeDasharray="251"
                  initial={{ strokeDashoffset: 0 }}
                  animate={{ strokeDashoffset: 175 }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
              </motion.svg>
            </div>
            <div className="mt-2 text-center text-white font-medium text-xs">Market Share</div>
          </div>
        </div>
        
        <div className="flex items-center justify-between text-white text-sm">
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-primary-400 mr-2"></div>
            <span>Q3 Results</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-purple-400 mr-2"></div>
            <span>Q4 Projections</span>
          </div>
          <motion.div 
            className="px-3 py-1 bg-white/10 rounded-full"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Live Data
          </motion.div>
        </div>
      </div>
    </div>
  </motion.div>
);

const Home = () => {
  // Animation references
  const heroRef = useRef(null);
  const servicesRef = useRef(null);
  const statsRef = useRef(null);
  const isServicesInView = useInView(servicesRef, { once: false, amount: 0.2 });
  const isStatsInView = useInView(statsRef, { once: false, amount: 0.5 });
  
  // Scroll progress for parallax effects
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  // Scroll transformations
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, 100]);
  
  // Animated text for hero section
  const [heroTextIndex, setHeroTextIndex] = useState(0);
  const heroTexts = [
    'Predictive Analytics',
    'Machine Learning',
    'Data Visualization',
    'Business Intelligence'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroTextIndex((prev) => (prev + 1) % heroTexts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Client logos
  const clientLogos = [
    { name: 'Microsoft', image: 'https://dummyimage.com/150x50/003fff/ffffff&text=Microsoft' },
    { name: 'Google', image: 'https://dummyimage.com/150x50/db4437/ffffff&text=Google' },
    { name: 'Amazon', image: 'https://dummyimage.com/150x50/ff9900/ffffff&text=Amazon' },
    { name: 'IBM', image: 'https://dummyimage.com/150x50/1e88e5/ffffff&text=IBM' },
    { name: 'Oracle', image: 'https://dummyimage.com/150x50/f50057/ffffff&text=Oracle' },
    { name: 'Salesforce', image: 'https://dummyimage.com/150x50/00a1e0/ffffff&text=Salesforce' },
  ];

  // Services with icons
  const services = [
    {
      id: 1,
      title: 'Data Strategy & Consulting',
      description: 'Build comprehensive data roadmaps aligned with your business objectives.',
      icon: <FiBarChart2 className="w-8 h-8" />,
      gradient: 'from-blue-500 to-cyan-400',
    },
    {
      id: 2,
      title: 'Machine Learning Models',
      description: 'Develop custom AI solutions trained on your specific business data.',
      icon: <FiCpu className="w-8 h-8" />,
      gradient: 'from-violet-500 to-purple-500',
    },
    {
      id: 3,
      title: 'Business Intelligence',
      description: 'Transform raw data into actionable insights through interactive dashboards.',
      icon: <FiPieChart className="w-8 h-8" />,
      gradient: 'from-amber-500 to-orange-400',
    },
    {
      id: 4,
      title: 'Big Data Solutions',
      description: 'Harness the power of large-scale data processing and analytics.',
      icon: <FiDatabase className="w-8 h-8" />,
      gradient: 'from-emerald-500 to-green-400',
    },
  ];

  // Testimonials
  const testimonials = [
    {
      id: 1,
      quote: "Neurolytix transformed our business decision-making process. Their predictive models have increased our revenue by 27% in just 6 months.",
      author: "Sarah Johnson",
      title: "CTO, TechCorp Inc.",
      image: "https://randomuser.me/api/portraits/women/45.jpg"
    },
    {
      id: 2,
      quote: "The BI dashboards they developed give us unprecedented visibility into our operations. We can now identify opportunities and issues in real-time.",
      author: "Michael Chen",
      title: "COO, LogisticsPlus",
      image: "https://randomuser.me/api/portraits/men/36.jpg"
    },
    {
      id: 3,
      quote: "Working with Neurolytix has been a game-changer. Their expertise in AI and predictive analytics helped us stay ahead of market trends.",
      author: "Aisha Patel",
      title: "CEO, RetailNova",
      image: "https://randomuser.me/api/portraits/women/27.jpg"
    }
  ];

  // Blog posts
  const blogPosts = [
    {
      id: 1,
      title: 'How AI is Revolutionizing Financial Forecasting',
      excerpt: 'Discover how machine learning models are providing unprecedented accuracy in financial predictions and market analysis.',
      category: 'Artificial Intelligence',
      date: '2023-11-15',
      image: 'https://dummyimage.com/600x400/083675/ffffff&text=AI+Finance',
      slug: 'ai-financial-forecasting'
    },
    {
      id: 2,
      title: 'The Power of Real-time Analytics in E-commerce',
      excerpt: 'Real-time data processing enables e-commerce businesses to personalize customer experiences and optimize operations instantly.',
      category: 'Big Data',
      date: '2023-11-08',
      image: 'https://dummyimage.com/600x400/083675/ffffff&text=Ecommerce+Analytics',
      slug: 'real-time-ecommerce-analytics'
    },
    {
      id: 3,
      title: 'Building Scalable Data Pipelines: Best Practices',
      excerpt: 'Learn proven approaches to designing data infrastructure that grows with your business needs.',
      category: 'Data Engineering',
      date: '2023-11-01',
      image: 'https://dummyimage.com/600x400/083675/ffffff&text=Data+Pipelines',
      slug: 'scalable-data-pipelines'
    }
  ];

  // Stats counter animation
  const stats = [
    { value: 97, symbol: "%", label: "Client Satisfaction" },
    { value: 250, symbol: "+", label: "Projects Delivered" },
    { value: 15, symbol: "+", label: "Industries Served" },
    { value: 30, symbol: "%", label: "Avg. ROI Improvement" }
  ];

  // Counter animation component
  const Counter = ({ value, symbol, isInView }) => {
    const springValue = useSpring(0, { 
      stiffness: 50, 
      damping: 10,
      duration: 2
    });
    
    useEffect(() => {
      if (isInView) {
        springValue.set(value);
      }
    }, [isInView, value, springValue]);
    
    return (
      <motion.span>{springValue.get().toFixed(0)}{symbol}</motion.span>
    );
  };

  return (
    <>
      {/* Hero Section with parallax effect */}
      <section 
        className="relative min-h-screen pt-40 pb-20 flex items-center overflow-hidden"
        ref={heroRef}
      >
        {/* Background Elements */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <AnimatedShapes />
          <div className="absolute inset-0 bg-gradient-to-b from-primary-900/80 to-primary-700/90"></div>
        </div>
        
        <div className="container-custom relative">
          <div className="flex flex-col lg:flex-row items-center">
            <motion.div 
              className="lg:w-1/2 mb-12 lg:mb-0 z-10"
              style={{ y: heroY, opacity: heroOpacity }}
            >
              <motion.h1 
                className="mb-6 font-bold text-white leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                Transform Your Business with Advanced<br />
                <span className="relative inline-block h-[1.2em] overflow-hidden">
                  {heroTexts.map((text, index) => (
                    <span 
                      key={text}
                      className={`absolute left-0 transition-all duration-500 ease-out text-primary-200
                        ${index === heroTextIndex ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                    >
                      {text}
                    </span>
                  ))}
                </span>
              </motion.h1>
              
              <motion.p 
                className="text-xl text-primary-100 mb-8 max-w-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                We build cutting-edge data science solutions that help enterprises extract valuable insights 
                and drive strategic decisions in today's data-driven world.
              </motion.p>
              
              <motion.div 
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                <Button 
                  to="/services" 
                  variant="primary"
                  size="lg"
                  className="bg-white text-primary-700 hover:bg-primary-50 group"
                >
                  Explore Our Services
                  <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                
                <Button 
                  to="/contact"
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white/10"
                >
                  Schedule a Consultation
                </Button>
              </motion.div>
            </motion.div>
            
            <div className="lg:w-1/2 z-10">
              <DataVisualizationAnimation />
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <div className="w-8 h-12 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white rounded-full animate-bounce"></div>
          </div>
        </motion.div>
      </section>

      {/* Client Logos Section with infinite marquee animation */}
      <section className="py-16 bg-gray-50 relative overflow-hidden">
        <div className="container-custom">
          <motion.h3 
            className="text-center text-secondary-600 mb-12 font-medium"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Trusted by leading companies worldwide
          </motion.h3>
          
          {/* Infinite logo marquee */}
          <div className="overflow-hidden relative">
            <motion.div
              className="flex gap-12 items-center"
              animate={{
                x: [0, -1500],
              }}
              transition={{
                x: {
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear",
                },
              }}
            >
              {/* Double the logos to create seamless loop */}
              {[...clientLogos, ...clientLogos].map((client, index) => (
                <div key={`${client.name}-${index}`} className="flex-shrink-0">
                  <img 
                    src={client.image} 
                    alt={client.name} 
                    className="h-10 w-auto filter grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
        
        {/* Background elements */}
        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-primary-100 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary-100 rounded-full opacity-20 blur-3xl"></div>
      </section>

      {/* Services Section with hover effects */}
      <section className="section bg-white relative" id="services" ref={servicesRef}>
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Our Services</h2>
            <p className="section-subtitle">
              We deliver end-to-end data science solutions to help organizations 
              unlock the full potential of their data.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {services.map((service, index) => (
              <ServiceCard 
                key={service.id} 
                service={service} 
                index={index} 
                isInView={isServicesInView}
              />
            ))}
          </div>

          <div className="text-center mt-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Button to="/services" variant="outline" className="group">
                View All Services <FiChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>
        </div>
        
        {/* Background elements */}
        <div className="absolute top-1/4 left-0 h-64 w-64 rounded-full bg-primary-100 opacity-20 blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 h-64 w-64 rounded-full bg-primary-100 opacity-20 blur-3xl"></div>
      </section>

      {/* Stats Section with counter animations */}
      <section className="py-20 bg-gray-50" ref={statsRef}>
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <h3 className="text-4xl lg:text-5xl font-bold text-primary-600 mb-2">
                  <Counter value={stat.value} symbol={stat.symbol} isInView={isStatsInView} />
                </h3>
                <p className="text-secondary-600">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section with gradient and parallax background */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-800 to-primary-900"></div>
        <div className="absolute inset-0 opacity-10 mix-blend-overlay">
          {/* Abstract data visualization pattern */}
          <svg width="100%" height="100%">
            <pattern id="pattern-circles" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse" patternContentUnits="userSpaceOnUse">
              <circle id="pattern-circle" cx="10" cy="10" r="1.6257413380501518" fill="#fff"></circle>
            </pattern>
            <rect id="rect" x="0" y="0" width="100%" height="100%" fill="url(#pattern-circles)"></rect>
          </svg>
        </div>
        
        {/* Animated patterns */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div 
            className="absolute -top-40 -right-40 w-80 h-80 bg-primary-600 rounded-full opacity-20 blur-3xl"
            animate={{ 
              x: [0, -30, 0], 
              y: [0, 30, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          ></motion.div>
          <motion.div 
            className="absolute top-1/2 left-0 w-64 h-64 bg-white rounded-full opacity-5 blur-3xl"
            animate={{ 
              x: [0, 30, 0], 
              y: [0, -30, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          ></motion.div>
          <motion.div 
            className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary-500 rounded-full opacity-10 blur-3xl"
            animate={{ 
              scale: [1, 1.2, 1], 
              rotate: [0, 45, 0] 
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 5 }}
          ></motion.div>
        </div>
        
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h2 
              className="text-3xl md:text-5xl font-bold mb-6 text-white"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Ready to unleash the power of your data?
            </motion.h2>
            
            <motion.p 
              className="text-lg md:text-xl text-primary-100 mb-10"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Get in touch with our team of data scientists and AI experts to discover 
              how we can help your business grow with data-driven insights.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Button 
                to="/contact" 
                variant="primary"
                size="lg"
                className="bg-white text-primary-700 hover:bg-primary-50 group"
              >
                Start Your Data Journey
                <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section with card animations */}
      <section className="section bg-gray-50 relative overflow-hidden" id="testimonials">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Client Success Stories</h2>
            <p className="section-subtitle">
              Hear from our clients about how our data science solutions have transformed their businesses.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16">
            {testimonials.map((testimonial, index) => (
              <Testimonial 
                key={testimonial.id} 
                testimonial={testimonial} 
                index={index} 
              />
            ))}
          </div>
        </div>
        
        {/* Background elements */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary-100 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-primary-100 rounded-full opacity-20 blur-3xl"></div>
      </section>

      {/* Blog Section with image loading animations */}
      <section className="section bg-white relative" id="blog">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Latest Insights</h2>
            <p className="section-subtitle">
              Stay informed with our latest articles on data science, AI, and analytics.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {blogPosts.map((post, index) => (
              <BlogCard 
                key={post.id} 
                post={post} 
                index={index} 
              />
            ))}
          </div>

          <div className="text-center mt-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Button to="/blog" variant="outline" className="group">
                View All Articles <FiChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>
        </div>
        
        {/* Background elements */}
        <div className="absolute top-1/3 right-0 h-64 w-64 rounded-full bg-primary-100 opacity-20 blur-3xl"></div>
        <div className="absolute bottom-1/3 left-0 h-64 w-64 rounded-full bg-primary-100 opacity-20 blur-3xl"></div>
      </section>

      {/* Contact CTA with glass card effect */}
      <section className="section bg-gray-50">
        <div className="container-custom">
          <motion.div 
            className="glass-card p-8 md:p-12 lg:p-16 relative overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Background design elements */}
            <div className="absolute -top-16 -right-16 w-32 h-32 bg-primary-500 rounded-full opacity-10"></div>
            <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-primary-500 rounded-full opacity-10"></div>
            
            <div className="flex flex-col lg:flex-row items-center justify-between relative z-10">
              <div className="lg:w-2/3 mb-8 lg:mb-0">
                <h3 className="text-2xl md:text-3xl font-bold mb-4 gradient-text">
                  Transform your business with data-driven insights
                </h3>
                <p className="text-lg text-secondary-600">
                  Schedule a free consultation with our data science experts to explore how 
                  we can help you achieve your business goals.
                </p>
              </div>
              <Button 
                to="/contact" 
                variant="primary"
                size="lg"
                className="group"
              >
                Contact Us Today
                <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Home;
