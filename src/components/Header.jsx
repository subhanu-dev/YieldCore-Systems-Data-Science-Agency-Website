import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 backdrop-blur-sm ${
        scrolled 
          ? 'bg-primary/95 shadow-lg py-3' 
          : 'bg-primary/80 py-5'
      }`}
    >
      <div className="container-custom">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center"
            >
              <span className="text-2xl font-bold text-background">
                Yield<span className="text-cta group-hover:text-accent transition-colors duration-300">core</span>
              </span>
              <span className="ml-1 text-xs tracking-[0.25em] mt-1 text-background/70">
                SYSTEMS
              </span>
            </motion.div>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1 lg:space-x-2">
            {['Services', 'Case Studies', 'Blog', 'About', 'Contact'].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <NavLink 
                  to={`/${item.toLowerCase().replace(' ', '-')}`}
                  className={({ isActive }) => `
                    relative px-4 py-2 text-sm font-medium transition-all duration-200
                    ${isActive 
                      ? 'text-cta' 
                      : 'text-background hover:text-cta'}
                  `}
                >
                  {({ isActive }) => (
                    <>
                      <span>{item}</span>
                      {isActive && (
                        <motion.span 
                          className="absolute bottom-0 left-0 w-full h-0.5 bg-cta rounded-full"
                          layoutId="underline"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </motion.div>
            ))}
          </nav>
          
          {/* CTA Button */}
          <div className="hidden md:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              <Link 
                to="/contact"
                className="bg-cta hover:bg-accent text-background px-6 py-2.5 rounded-md font-medium transition-colors relative overflow-hidden group"
              >
                <span className="relative z-10">Get Started</span>
                <span className="absolute inset-0 bg-accent transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200"></span>
              </Link>
            </motion.div>
          </div>
          
          {/* Mobile menu button */}
          <motion.button 
            className="md:hidden p-2 text-background focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.9 }}
            aria-label="Toggle menu"
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </motion.button>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-card overflow-hidden"
          >
            <div className="container-custom py-5">
              <motion.nav 
                className="flex flex-col space-y-4"
                initial="closed"
                animate="open"
                variants={{
                  open: {
                    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
                  },
                  closed: {}
                }}
              >
                {['Services', 'Case Studies', 'Blog', 'About', 'Contact'].map((item) => (
                  <motion.div
                    key={item}
                    variants={{
                      open: { opacity: 1, y: 0 },
                      closed: { opacity: 0, y: 20 }
                    }}
                  >
                    <NavLink 
                      to={`/${item.toLowerCase().replace(' ', '-')}`}
                      className={({ isActive }) => `
                        block px-4 py-3 rounded-lg font-medium transition-colors
                        ${isActive 
                          ? 'text-cta bg-primary/30' 
                          : 'text-background hover:text-cta hover:bg-primary/10'}
                      `}
                      onClick={() => setIsOpen(false)}
                    >
                      {item}
                    </NavLink>
                  </motion.div>
                ))}
                <motion.div
                  variants={{
                    open: { opacity: 1, y: 0 },
                    closed: { opacity: 0, y: 20 }
                  }}
                  className="pt-2"
                >
                  <Link 
                    to="/contact"
                    className="block bg-cta text-background px-4 py-3 rounded-lg font-medium text-center hover:bg-accent transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    Get Started
                  </Link>
                </motion.div>
              </motion.nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
