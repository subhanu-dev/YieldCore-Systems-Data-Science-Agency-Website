import React from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';

const Testimonial = ({ testimonial, index }) => {
  return (
    <motion.div 
      className="card group p-8 h-full relative bg-white"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
    >
      {/* Decorative elements */}
      <div className="absolute w-24 h-24 -top-6 -right-6 bg-primary-50 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 blur-xl"></div>
      
      <div className="relative z-10">
        <div className="text-primary-500 mb-6 flex justify-between items-center">
          <FaQuoteLeft size={32} className="text-primary-200 group-hover:text-primary-400 transition-colors" />
          <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-primary-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>
        
        <p className="text-secondary-700 mb-8 italic font-light text-lg leading-relaxed">"{testimonial.quote}"</p>
        
        <div className="flex items-center">
          <div className="mr-4 relative">
            <div className="h-14 w-14 rounded-full overflow-hidden ring-2 ring-primary-100 group-hover:ring-primary-300 transition-all duration-300">
              <img 
                src={testimonial.image} 
                alt={testimonial.author} 
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-primary-500 rounded-full hidden group-hover:block"></div>
          </div>
          <div>
            <p className="font-semibold text-secondary-800 group-hover:text-primary-600 transition-colors">{testimonial.author}</p>
            <p className="text-sm text-secondary-600">{testimonial.title}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Testimonial;
