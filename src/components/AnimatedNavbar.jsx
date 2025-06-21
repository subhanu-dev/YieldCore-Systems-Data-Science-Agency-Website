import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiChevronDown } from 'react-icons/fi';

/**
 * AnimatedNavbar - Modern animated navigation component with micro-interactions
 * 
 * @param {Object} props
 * @param {Array} props.items - Navigation items with structure { name, path, children? }
 * @param {string} props.logo - Path to logo image
 * @param {boolean} props.transparent - Whether navbar should be transparent initially
 * @param {string} props.accentColor - Color for active items and hover states
 */
const AnimatedNavbar = ({ 
  items = [],
  logo = '/logo.svg',
  transparent = true,
  accentColor = '#1ee8a1',
  ...props
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const navRef = useRef(null);
  const indicatorRef = useRef(null);
  const location = useLocation();

  // Track scroll position to change navbar appearance
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on location change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Animate the active indicator
  useEffect(() => {
    const moveIndicator = () => {
      const activeLink = document.querySelector('.nav-link.active');
      if (activeLink && indicatorRef.current) {
        const { width, left } = activeLink.getBoundingClientRect();
        const navLeft = navRef.current ? navRef.current.getBoundingClientRect().left : 0;
        
        indicatorRef.current.style.width = `${width}px`;
        indicatorRef.current.style.transform = `translateX(${left - navLeft}px)`;
        indicatorRef.current.style.opacity = '1';
      } else if (indicatorRef.current) {
        indicatorRef.current.style.opacity = '0';
      }
    };

    moveIndicator();
    window.addEventListener('resize', moveIndicator);
    return () => window.removeEventListener('resize', moveIndicator);
  }, [location.pathname]);

  // Animation variants
  const navbarVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.5,
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };

  const childVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        type: "spring", 
        stiffness: 300, 
        damping: 24 
      }
    }
  };

  const mobileMenuVariants = {
    closed: { 
      height: 0,
      opacity: 0,
      transition: { 
        duration: 0.3,
        when: "afterChildren",
        staggerChildren: 0.05,
        staggerDirection: -1
      }
    },
    open: { 
      height: 'auto',
      opacity: 1,
      transition: { 
        duration: 0.4,
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };

  const mobileItemVariants = {
    closed: { opacity: 0, y: -10 },
    open: { opacity: 1, y: 0 }
  };

  const dropdownVariants = {
    closed: { 
      opacity: 0, 
      scale: 0.95,
      y: -10,
      pointerEvents: "none",
      transition: { duration: 0.2 }
    },
    open: { 
      opacity: 1, 
      scale: 1,
      y: 0,
      pointerEvents: "auto",
      transition: { 
        type: "spring", 
        stiffness: 400, 
        damping: 20 
      }
    }
  };

  // Handle dropdown hover
  const handleMouseEnter = (index) => {
    setActiveIndex(index);
  };

  const handleMouseLeave = () => {
    setActiveIndex(null);
  };

  return (
    <motion.nav
      ref={navRef}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled || !transparent ? 'bg-white shadow-lg py-3' : 'bg-transparent py-5'
      }`}
      initial="hidden"
      animate="visible"
      variants={navbarVariants}
      {...props}
    >
      <div className="container-custom mx-auto">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <motion.div 
            className="flex items-center"
            variants={childVariants}
          >
            <NavLink to="/" className="flex items-center">
              <img src={logo} alt="DS Agency" className="h-10" />
            </NavLink>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <div className="relative flex items-center space-x-8">
              {/* Active Nav Indicator */}
              <div 
                ref={indicatorRef}
                className="absolute bottom-0 h-1 bg-gradient-to-r from-[#1ee8a1] to-[#4dabf7] rounded-full transition-all duration-300 opacity-0"
              />
              
              {/* Nav Items */}
              {items.map((item, index) => (
                <div 
                  key={index}
                  className="relative py-2"
                  onMouseEnter={() => handleMouseEnter(index)}
                  onMouseLeave={handleMouseLeave}
                >
                  <motion.div variants={childVariants}>
                    {item.children ? (
                      <button 
                        className={`flex items-center text-base font-medium ${
                          location.pathname.startsWith(item.path) ? 'text-[#1ee8a1]' : 
                          (isScrolled || !transparent) ? 'text-gray-900 hover:text-[#1ee8a1]' : 
                          'text-white hover:text-[#1ee8a1]'
                        } transition-colors duration-200 nav-link ${
                          location.pathname.startsWith(item.path) ? 'active' : ''
                        }`}
                      >
                        {item.name}
                        <motion.span 
                          animate={{ rotate: activeIndex === index ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="ml-1 text-xs"
                        >
                          <FiChevronDown />
                        </motion.span>
                      </button>
                    ) : (
                      <NavLink
                        to={item.path}
                        className={({ isActive }) => 
                          `text-base font-medium ${
                            isActive ? 'text-[#1ee8a1]' : 
                            (isScrolled || !transparent) ? 'text-gray-900 hover:text-[#1ee8a1]' : 
                            'text-white hover:text-[#1ee8a1]'
                          } transition-colors duration-200 nav-link ${
                            isActive ? 'active' : ''
                          }`
                        }
                      >
                        {item.name}
                      </NavLink>
                    )}
                  </motion.div>

                  {/* Dropdown Menu */}
                  {item.children && (
                    <AnimatePresence>
                      {activeIndex === index && (
                        <motion.div
                          className="absolute left-0 mt-2 w-56 origin-top-left bg-white rounded-lg shadow-lg overflow-hidden z-50"
                          variants={dropdownVariants}
                          initial="closed"
                          animate="open"
                          exit="closed"
                        >
                          <div className="py-2">
                            {item.children.map((child, childIndex) => (
                              <NavLink
                                key={childIndex}
                                to={child.path}
                                className={({ isActive }) => 
                                  `block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 ${
                                    isActive ? 'text-[#1ee8a1] font-medium' : ''
                                  }`
                                }
                              >
                                {child.name}
                              </NavLink>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.div variants={childVariants}>
              <NavLink
                to="/contact"
                className="bg-gradient-to-r from-[#1ee8a1] to-[#4dabf7] text-white py-2 px-6 rounded-full font-medium hover:shadow-lg hover:shadow-[#1ee8a1]/20 transition-all duration-300"
              >
                Get Started
              </NavLink>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <motion.div className="lg:hidden" variants={childVariants}>
            <button
              className={`p-2 rounded-md focus:outline-none ${
                isScrolled || !transparent 
                  ? 'text-gray-900 hover:bg-gray-100' 
                  : 'text-white hover:bg-white/10'
              }`}
              onClick={() => setIsOpen(!isOpen)}
            >
              <motion.div
                initial={false}
                animate={{ rotate: isOpen ? 90 : 0 }}
                transition={{ duration: 0.2 }}
              >
                {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
              </motion.div>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="lg:hidden overflow-hidden bg-white shadow-lg"
            variants={mobileMenuVariants}
            initial="closed"
            animate="open"
            exit="closed"
          >
            <div className="container-custom mx-auto py-4 space-y-2">
              {items.map((item, index) => (
                <div key={index}>
                  {item.children ? (
                    <div className="mb-2">
                      <motion.div
                        className="flex items-center justify-between px-4 py-2 text-gray-900 font-medium"
                        variants={mobileItemVariants}
                      >
                        <span>{item.name}</span>
                        <span><FiChevronDown /></span>
                      </motion.div>
                      <div className="pl-4 ml-4 border-l border-gray-200 mt-2">
                        {item.children.map((child, childIndex) => (
                          <motion.div key={childIndex} variants={mobileItemVariants}>
                            <NavLink
                              to={child.path}
                              className={({ isActive }) => 
                                `block px-4 py-2 text-sm ${
                                  isActive 
                                    ? 'text-[#1ee8a1] font-medium' 
                                    : 'text-gray-600 hover:text-gray-900'
                                }`
                              }
                              onClick={() => setIsOpen(false)}
                            >
                              {child.name}
                            </NavLink>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <motion.div variants={mobileItemVariants}>
                      <NavLink
                        to={item.path}
                        className={({ isActive }) => 
                          `block px-4 py-2 ${
                            isActive 
                              ? 'text-[#1ee8a1] font-medium' 
                              : 'text-gray-900 hover:bg-gray-50'
                          }`
                        }
                        onClick={() => setIsOpen(false)}
                      >
                        {item.name}
                      </NavLink>
                    </motion.div>
                  )}
                </div>
              ))}
              <motion.div variants={mobileItemVariants} className="pt-2">
                <NavLink
                  to="/contact"
                  className="block mx-4 text-center bg-gradient-to-r from-[#1ee8a1] to-[#4dabf7] text-white py-3 px-6 rounded-md font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  Get Started
                </NavLink>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default AnimatedNavbar;