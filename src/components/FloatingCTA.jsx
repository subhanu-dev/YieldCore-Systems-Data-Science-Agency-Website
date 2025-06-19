import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiMessageCircle, FiX } from 'react-icons/fi';

const FloatingCTA = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
        setIsOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <AnimatePresence>
        {isVisible && (
          <>
            {/* Popup Message */}
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.8 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  className="absolute bottom-16 right-0 bg-background rounded-lg shadow-2xl p-5 w-72 border border-background-200"
                >
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-bold text-primary">Need help?</h3>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="text-subtext hover:text-accent"
                    >
                      <FiX />
                    </button>
                  </div>

                  <p className="text-subtext mb-4">
                    Let's discuss how Yieldcore Systems can help you transform your business with advanced data science solutions.
                  </p>

                  <Link
                    to="/contact"
                    className="block bg-cta text-background text-center py-2 px-4 rounded-md hover:bg-accent transition-colors w-full"
                  >
                    Get in Touch
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Button */}
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              className="bg-cta hover:bg-accent text-background p-4 rounded-full shadow-lg transition-colors flex items-center justify-center"
              aria-label="Contact us"
            >
              <FiMessageCircle size={24} />
            </motion.button>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FloatingCTA;

