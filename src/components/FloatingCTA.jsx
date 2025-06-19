import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMessageSquare, FiX } from 'react-icons/fi';

const FloatingCTA = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 700) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
        setIsExpanded(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <AnimatePresence>
        {isVisible && (
          <motion.div
            className="fixed bottom-8 right-8 z-40"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Main CTA button */}
            <motion.button
              className="flex items-center justify-center bg-primary-600 text-white rounded-full h-14 w-14 shadow-lg hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 relative z-10"
              onClick={() => setIsExpanded(!isExpanded)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isExpanded ? <FiX size={24} /> : <FiMessageSquare size={24} />}
            </motion.button>

            {/* Expanded menu */}
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  className="absolute bottom-16 right-0 bg-white rounded-lg shadow-xl p-4 w-64 mb-4"
                  initial={{ opacity: 0, scale: 0.8, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <h4 className="text-lg font-semibold mb-2 text-secondary-900">
                    How can we help?
                  </h4>
                  <p className="text-secondary-600 text-sm mb-4">
                    Schedule a free consultation with our data science experts.
                  </p>

                  <div className="space-y-2">
                    <Link
                      to="/contact"
                      className="block w-full bg-primary-600 text-white text-center py-2 rounded-md hover:bg-primary-700 transition-colors"
                    >
                      Schedule a Demo
                    </Link>
                    <Link
                      to="/contact"
                      className="block w-full bg-white border border-primary-600 text-primary-600 text-center py-2 rounded-md hover:bg-primary-50 transition-colors"
                    >
                      Contact Us
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pulsating effect behind the button */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            className="fixed bottom-8 right-8 z-30 w-14 h-14 rounded-full bg-primary-500"
            initial={{ opacity: 0, scale: 1 }}
            animate={{
              opacity: [0.5, 0.2, 0],
              scale: [1, 1.5, 2],
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              repeatType: 'loop',
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default FloatingCTA;
