import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import ServiceCard from '../components/ServiceCard';
import Testimonial from '../components/Testimonial';
import BlogCard from '../components/BlogCard';
import { 
  FiChevronRight, 
  FiArrowRight, 
  FiBarChart2, 
  FiCpu, 
  FiDatabase, 
  FiPieChart, 
  FiTrendingUp 
} from 'react-icons/fi';

// Hero Text Animation Component
const AnimatedText = () => {
  const [index, setIndex] = useState(0);
  const phrases = [
    "Predictive Analytics",
    "Machine Learning",
    "Data Visualization",
    "Business Intelligence"
  ];

  useEffect(() => {
    const intervalId = setInterval(() => {
      setIndex(prevIndex => (prevIndex + 1) % phrases.length);
    }, 3000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="relative h-[60px] md:h-[70px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          className="absolute left-0 text-cta font-bold"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -50, opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {phrases[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
};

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
    const [count, setCount] = useState(0);
    
    useEffect(() => {
      if (!isInView) return;
      
      let start = 0;
      const duration = 2000; // 2 seconds
      const end = Math.floor(value);
      
      // Animation speed will vary based on the target value
      const incrementTime = Math.floor(duration / end);
      
      let timer;
      
      const updateCount = () => {
        start += 1;
        setCount(start);
        
        if (start < end) {
          timer = setTimeout(updateCount, incrementTime);
        }
      };
      
      timer = setTimeout(updateCount, incrementTime);
      
      return () => clearTimeout(timer);
    }, [value, isInView]);
    
    return (
      <span>{count}{symbol}</span>
    );
  };

  return (
    <>
      {/* Hero Section with updated text color */}
      <section className="relative min-h-screen pt-32 pb-20 flex items-center overflow-hidden bg-gradient-to-br from-primary to-card">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden z-0">
          {/* Abstract network pattern */}
          <div className="absolute w-full h-full opacity-10">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                  <path d="M 50 0 L 0 0 0 50" fill="none" stroke="white" strokeWidth="0.5" opacity="0.3"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
          
          {/* Animated gradient orbs */}
          <motion.div 
            className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent rounded-full opacity-10 blur-[100px]"
            animate={{ 
              x: [0, 30, 0],
              y: [0, -20, 0],
            }}
            transition={{ 
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div 
            className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-cta rounded-full opacity-10 blur-[80px]"
            animate={{ 
              x: [0, -20, 0],
              y: [0, 30, 0],
            }}
            transition={{ 
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut", 
              delay: 2
            }}
          />
        </div>
        
        <div className="container-custom relative z-10">
          <div className="flex flex-col lg:flex-row items-center">
            <motion.div 
              className="lg:w-1/2 mb-12 lg:mb-0 text-background"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.h1 
                className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-background"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Transform Your Business with Advanced<br />
                <AnimatedText />
              </motion.h1>
              
              <motion.p 
                className="text-xl text-subtext mb-8 max-w-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                We build cutting-edge data science solutions that help enterprises extract valuable insights 
                and drive strategic decisions in today's data-driven world.
              </motion.p>
              
              <motion.div 
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <Button 
                  to="/services" 
                  variant="primary"
                  size="lg"
                  className="bg-cta text-background hover:bg-accent shadow-lg shadow-accent/20 group"
                >
                  Explore Our Services
                  <motion.span
                    className="inline-block ml-2"
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <FiArrowRight />
                  </motion.span>
                </Button>
                
                <Button 
                  to="/contact"
                  variant="outline"
                  size="lg"
                  className="border-2 border-background text-background hover:bg-background/10"
                >
                  Schedule a Consultation
                </Button>
              </motion.div>
            </motion.div>
            
            <div className="lg:w-1/2 relative">
              {/* Data visualization dashboard with updated colors */}
              <motion.div 
                className="relative z-10 rounded-2xl overflow-hidden shadow-2xl"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <div className="relative">
                  {/* Decorative elements */}
                  <motion.div 
                    className="absolute -top-6 -left-6 w-20 h-20 bg-primary-300 rounded-lg opacity-30"
                    animate={{ 
                      opacity: [0.3, 0.6, 0.3],
                      rotate: [0, 5, 0],
                      scale: [1, 1.05, 1]
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <motion.div 
                    className="absolute -bottom-8 -right-8 w-32 h-32 bg-primary-400 rounded-full opacity-30"
                    animate={{ 
                      opacity: [0.3, 0.5, 0.3],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  />
                  
                  <div className="bg-card p-8 rounded-2xl shadow-lg relative">
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      {/* Sales Data with updated colors */}
                      <div>
                        <div className="h-32 rounded-md overflow-hidden bg-primary/50 relative flex items-end p-2">
                          {[65, 40, 85, 30, 60].map((height, i) => (
                            <motion.div
                              key={i}
                              className="bg-cta w-4 mx-1 rounded-t-sm"
                              initial={{ height: 0 }}
                              animate={{ height: `${height}%` }}
                              transition={{ 
                                duration: 1.2,
                                delay: i * 0.1,
                                ease: "easeOut"
                              }}
                            />
                          ))}
                        </div>
                        <div className="mt-2 text-center text-background font-medium text-xs">Sales Data</div>
                      </div>
                      
                      {/* User Growth with updated colors */}
                      <div>
                        <div className="h-32 rounded-md overflow-hidden bg-primary/50 relative p-2">
                          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                            <motion.path
                              d="M0,50 C20,30 40,70 60,40 S80,50 100,30"
                              fill="none"
                              stroke="#FF5722"
                              strokeWidth="2"
                              strokeLinecap="round"
                              initial={{ pathLength: 0, opacity: 0 }}
                              animate={{ pathLength: 1, opacity: 1 }}
                              transition={{ duration: 2 }}
                            />
                            <motion.path
                              d="M0,70 C20,60 40,90 60,60 S80,70 100,50"
                              fill="none"
                              stroke="#B02E0C"
                              strokeWidth="2"
                              strokeLinecap="round"
                              initial={{ pathLength: 0, opacity: 0 }}
                              animate={{ pathLength: 1, opacity: 1 }}
                              transition={{ duration: 2, delay: 0.5 }}
                            />
                          </svg>
                        </div>
                        <div className="mt-2 text-center text-background font-medium text-xs">User Growth</div>
                      </div>
                      
                      {/* Market Share with updated colors */}
                      <div>
                        <div className="h-32 rounded-md overflow-hidden bg-primary/50 flex items-center justify-center">
                          <motion.svg
                            width="80"
                            height="80"
                            viewBox="0 0 100 100"
                            initial={{ rotate: -90 }}
                          >
                            <motion.circle
                              cx="50"
                              cy="50"
                              r="40"
                              stroke="#FF5722"
                              strokeWidth="12"
                              fill="transparent"
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 0.65 }}
                              transition={{ duration: 2, ease: "easeInOut" }}
                            />
                            <motion.circle
                              cx="50"
                              cy="50"
                              r="40"
                              stroke="#B02E0C"
                              strokeWidth="12"
                              fill="transparent"
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 0.35 }}
                              transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
                            />
                          </motion.svg>
                        </div>
                        <div className="mt-2 text-center text-background font-medium text-xs">Market Share</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between text-background text-sm">
                      <div className="flex items-center">
                        <div className="w-3 h-3 rounded-full bg-cta mr-2"></div>
                        <span>Q3 Results</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-3 h-3 rounded-full bg-accent mr-2"></div>
                        <span>Q4 Projections</span>
                      </div>
                      <motion.div 
                        className="px-3 py-1 bg-white/10 rounded-full text-xs"
                        animate={{ opacity: [0.7, 1, 0.7] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        Live Data
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-8 h-14 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
            <motion.div 
              className="w-1.5 h-3 bg-white rounded-full"
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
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
