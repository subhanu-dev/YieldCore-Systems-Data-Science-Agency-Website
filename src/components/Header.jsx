import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiArrowRight, FiExternalLink } from 'react-icons/fi';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  
  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);
  
  // Add scroll event listener
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
    { name: "Careers", path: "/careers" } // Added Careers link
  ];
  
  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-black/95 backdrop-blur-md shadow-lg py-3 border-b-4 border-[#34C88B]' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container-custom">
        <div className="flex justify-between items-center">
          {/* Logo with improved visibility - Changed gradient to teal */}
          <Link to="/" className="flex items-center z-10">
            <div className="font-bold text-2xl text-primary flex items-center">
              <span className="bg-gradient-to-r from-[#1ee8a1] to-[#1ee8a1] bg-clip-text text-transparent drop-shadow-sm">Axis</span>
              <span className={scrolled ? 'text-[#ffffff] drop-shadow-sm' : 'text-white drop-shadow-sm'}>datatech</span>
              <span className="bg-gradient-to-r from-[#1ee8a1] to-[#1ee8a1] w-2 h-2 rounded-full ml-1 shadow-glow"></span>
            </div>
          </Link>
          
          {/* Desktop Navigation with improved text styling - Changed active color to teal */}
          <nav className="hidden lg:flex items-center">
            <div className="flex bg-background-50 rounded-full p-1 border border-background-100 shadow-sm mr-4">
              {navItems.map((item, index) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) => `
                    px-5 py-2 rounded-full transition-all duration-300 relative font-medium tracking-wide
                    ${isActive 
                      ? 'text-[#34C88B] font-semibold' 
                      : 'text-primary/90 hover:text-primary'
                    }
                  `}
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          className="absolute inset-0 bg-background-200/50 rounded-full -z-10"
                          layoutId="navBackground"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      )}
                      {item.name}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
            
            {/* CTA Button with improved text styling - Changed to teal */}
            <Link 
              to="/contact" 
              className="bg-[#34C88B] hover:bg-[#34C88B]/90 text-white px-6 py-2.5 rounded-full hover:shadow-lg hover:shadow-[#34C88B]/20 transition-all duration-300 flex items-center font-semibold tracking-wide text-shadow"
            >
              Get Started <FiArrowRight className="ml-2" />
            </Link>
          </nav>
          
          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-full focus:outline-none transition-colors duration-300 ${
                mobileMenuOpen 
                  ? 'bg-background-100 text-primary' 
                  : scrolled ? 'text-primary' : 'text-primary'
              }`}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu with improved text styling - Changed active colors to teal */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 right-0 bg-background/95 backdrop-blur-md shadow-xl border-t border-background-100"
          >
            <div className="container-custom py-6">
              <div className="grid gap-1">
                {navItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) => `
                      px-4 py-3 rounded-lg transition-all duration-200 flex justify-between items-center
                      ${isActive 
                        ? 'bg-[#34C88B]/10 text-[#34C88B] font-semibold border-l-4 border-[#34C88B]' 
                        : 'text-primary hover:bg-background-100/80 hover:text-[#34C88B] font-medium'}
                    `}
                  >
                    <span className="tracking-wide">{item.name}</span>
                    {location.pathname === item.path && <span className="text-xs bg-[#34C88B]/20 text-[#34C88B] rounded-full px-2 py-0.5 font-bold">Active</span>}
                  </NavLink>
                ))}
                
                <div className="h-px bg-gradient-to-r from-background-200 via-background-100 to-background-200 my-4"></div>
                
                <Link 
                  to="/contact" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="bg-[#34C88B] hover:bg-[#34C88B]/90 text-white px-4 py-3 rounded-lg transition-all duration-300 flex items-center justify-center font-semibold tracking-wide hover:shadow-lg hover:shadow-[#34C88B]/20 mt-1 text-shadow"
                >
                  Get Started <FiArrowRight className="ml-2" />
                </Link>
                
                <a 
                  href="https://axisdatatech.com" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 text-sm text-subtext flex items-center justify-center hover:text-primary transition-colors"
                >
                  Visit Axisdatatech Homepage <FiExternalLink className="ml-1" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
