import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

const ServiceCard = ({ service, index, isInView = true }) => {
  return (
    <motion.div 
      className="card group hover:shadow-xl h-full"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ 
        y: -10, 
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1)"
      }}
    >
      <div className="p-8 flex flex-col h-full justify-between relative overflow-hidden">
        {/* Animated background gradient */}
        <motion.div 
          className={`absolute inset-0 opacity-0 group-hover:opacity-5 bg-gradient-to-br ${service.gradient}`}
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 0.05 }}
          transition={{ duration: 0.3 }}
        />
        
        <div className="relative z-10">
          <div className={`mb-6 relative`}>
            {/* Icon background with gradient */}
            <div className={`h-16 w-16 rounded-xl flex items-center justify-center bg-gradient-to-br ${service.gradient} shadow-lg`}>
              <span className="text-white">{service.icon}</span>
            </div>
            
            {/* Animated decorative elements */}
            <motion.div 
              className="absolute w-3 h-3 bg-primary-200 rounded-full -top-1 -right-1 opacity-0 group-hover:opacity-100"
              initial={{ scale: 0 }}
              whileHover={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
            <motion.div 
              className="absolute w-2 h-2 bg-primary-300 rounded-full top-12 -right-2 opacity-0 group-hover:opacity-100"
              initial={{ scale: 0 }}
              whileHover={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            />
          </div>
          
          <h3 className="text-xl font-bold mb-3 group-hover:text-primary-600 transition-colors">{service.title}</h3>
          <p className="text-secondary-600 mb-5">{service.description}</p>
        </div>
        
        <Link 
          to={`/services#${service.title.toLowerCase().replace(/\s+/g, '-')}`} 
          className="inline-flex items-center text-primary-600 font-medium group-hover:text-primary-700 transition-colors relative z-10"
        >
          Learn more 
          <motion.span
            className="ml-2 inline-block"
            initial={{ x: 0 }}
            whileHover={{ x: 5 }}
            transition={{ duration: 0.2 }}
          >
            <FiArrowRight />
          </motion.span>
        </Link>
      </div>
      
      {/* Bottom accent border with gradient */}
      <motion.div 
        className={`h-1 bg-gradient-to-r ${service.gradient}`}
        initial={{ width: 0 }}
        whileHover={{ width: "100%" }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};

export default ServiceCard;
