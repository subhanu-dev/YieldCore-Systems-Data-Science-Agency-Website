import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiLinkedin, FiTwitter, FiGithub, FiFacebook, FiInstagram } from 'react-icons/fi';

/**
 * AnimatedFooter - Modern interactive footer with animations
 */
const AnimatedFooter = () => {
  const [focusedInput, setFocusedInput] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  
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
        damping: 12
      }
    }
  };
  
  // Social links with hover effects
  const socialLinks = [
    { icon: FiLinkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: FiTwitter, href: "https://twitter.com", label: "Twitter" },
    { icon: FiGithub, href: "https://github.com", label: "GitHub" },
    { icon: FiFacebook, href: "https://facebook.com", label: "Facebook" },
    { icon: FiInstagram, href: "https://instagram.com", label: "Instagram" },
  ];

  // Quick links
  const quickLinks = [
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Case Studies", path: "/case-studies" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];
  
  // Services links
  const serviceLinks = [
    { name: "Data Analysis", path: "/services/data-analysis" },
    { name: "Machine Learning", path: "/services/machine-learning" },
    { name: "BI Solutions", path: "/services/business-intelligence" },
    { name: "Data Strategy", path: "/services/data-strategy" },
    { name: "AI Consulting", path: "/services/ai-consulting" },
  ];
  
  // Handle newsletter submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!email.trim() || !email.includes('@')) {
      setSubmitError(true);
      return;
    }
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      setEmail('');
      setSubmitError(false);
      
      // Reset after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 3000);
    }, 600);
  };
  
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10 relative overflow-hidden">
      {/* Animated gradient shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute -top-32 -right-32 w-96 h-96 bg-[#1ee8a1] rounded-full mix-blend-multiply opacity-10 blur-[100px]"
          animate={{ 
            y: [0, -20, 0],
            scale: [1, 1.1, 1],
          }} 
          transition={{ 
            repeat: Infinity, 
            duration: 10,
            ease: "easeInOut" 
          }}
        ></motion.div>
        
        <motion.div 
          className="absolute -bottom-64 -left-32 w-[30rem] h-[30rem] bg-blue-500 rounded-full mix-blend-multiply opacity-10 blur-[120px]"
          animate={{ 
            y: [0, 30, 0],
            scale: [1, 0.9, 1],
          }} 
          transition={{ 
            repeat: Infinity, 
            duration: 12,
            ease: "easeInOut",
            delay: 1
          }}
        ></motion.div>
      </div>
      
      <div className="container-custom mx-auto">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          {/* Company Information */}
          <motion.div variants={itemVariants}>
            <Link to="/" className="inline-block mb-6">
              <img src="/logo-white.svg" alt="DS Agency" className="h-10" />
            </Link>
            
            <p className="text-gray-400 mb-8">
              Transforming businesses through data science and AI solutions that drive growth and innovation.
            </p>
            
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-800 text-gray-400 hover:text-white hover:bg-[#1ee8a1] transition-all duration-300"
                  aria-label={social.label}
                  whileHover={{ 
                    scale: 1.1, 
                    rotate: 5,
                    backgroundColor: "rgba(30, 232, 161, 1)",
                    color: "#000"
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>
          
          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-bold mb-6 relative">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#1ee8a1] rounded-full"></span>
            </h3>
            
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <Link 
                    to={link.path}
                    className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center"
                  >
                    <span>{link.name}</span>
                    <motion.span 
                      className="ml-1 opacity-0"
                      whileHover={{ opacity: 1, x: 2 }}
                    >
                      <FiArrowUpRight size={14} />
                    </motion.span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          {/* Services */}
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-bold mb-6 relative">
              Services
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#1ee8a1] rounded-full"></span>
            </h3>
            
            <ul className="space-y-3">
              {serviceLinks.map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <Link 
                    to={link.path}
                    className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center"
                  >
                    <span>{link.name}</span>
                    <motion.span 
                      className="ml-1 opacity-0"
                      whileHover={{ opacity: 1, x: 2 }}
                    >
                      <FiArrowUpRight size={14} />
                    </motion.span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          {/* Newsletter */}
          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-bold mb-6 relative">
              Subscribe to Our Newsletter
              <span className="absolute -bottom-2 left-0 w-12 h-1 bg-[#1ee8a1] rounded-full"></span>
            </h3>
            
            <p className="text-gray-400 mb-4">
              Get the latest insights and updates on data science and AI.
            </p>
            
            <form onSubmit={handleSubmit}>
              <div className="relative">
                <motion.div 
                  className="absolute inset-0 rounded-md"
                  animate={{ 
                    boxShadow: focusedInput 
                      ? "0 0 0 2px rgba(30, 232, 161, 0.5)" 
                      : submitError 
                        ? "0 0 0 2px rgba(239, 68, 68, 0.5)"
                        : "0 0 0 0 rgba(0, 0, 0, 0)" 
                  }}
                  transition={{ duration: 0.2 }}
                ></motion.div>
                
                <input 
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (submitError) setSubmitError(false);
                  }}
                  onFocus={() => setFocusedInput(true)}
                  onBlur={() => setFocusedInput(false)}
                  placeholder="Enter your email"
                  className={`w-full bg-gray-800 border ${
                    submitError ? 'border-red-500' : 'border-gray-700'
                  } rounded-md py-3 px-4 text-white placeholder-gray-500 focus:outline-none`}
                />
                
                <motion.button 
                  type="submit"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-[#1ee8a1] text-black rounded-md py-1 px-4 font-medium"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  disabled={isSubmitted}
                >
                  {isSubmitted ? 'Sent!' : 'Join'}
                </motion.button>
              </div>
              
              {submitError && (
                <motion.p 
                  className="mt-2 text-red-500 text-sm"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  Please enter a valid email address.
                </motion.p>
              )}
            </form>
          </motion.div>
        </motion.div>
        
        {/* Bottom Bar */}
        <motion.div 
          className="border-t border-gray-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} DS Agency. All rights reserved.
          </p>
          
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy-policy" className="text-gray-500 hover:text-white text-sm">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="text-gray-500 hover:text-white text-sm">
              Terms of Service
            </Link>
            <Link to="/cookies" className="text-gray-500 hover:text-white text-sm">
              Cookie Policy
            </Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default AnimatedFooter;