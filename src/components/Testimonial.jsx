import React from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';

const Testimonial = ({ testimonial, index }) => {
  return (
    <motion.div 
      className="card p-8"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="text-primary-500 mb-4">
        <FaQuoteLeft size={24} />
      </div>
      <p className="text-secondary-700 mb-6 italic">"{testimonial.quote}"</p>
      <div className="flex items-center">
        <img 
          src={testimonial.image} 
          alt={testimonial.author} 
          className="h-12 w-12 rounded-full object-cover mr-4"
        />
        <div>
          <p className="font-semibold">{testimonial.author}</p>
          <p className="text-sm text-secondary-600">{testimonial.title}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default Testimonial;
