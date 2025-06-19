import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

const ServiceCard = ({ service, index, isInView = true }) => {
  // Update gradient maps to match color palette
  const gradientMap = {
    'from-blue-500 to-cyan-400': 'from-cta to-accent',
    'from-violet-500 to-purple-500': 'from-accent to-cta',
    'from-amber-500 to-orange-400': 'from-cta/90 to-accent/90',
    'from-emerald-500 to-green-400': 'from-accent/90 to-cta/90',
  };

  // Map any existing gradient to new color scheme
  const gradient = service.gradient ? 
    gradientMap[service.gradient] || 'from-cta to-accent' : 
    'from-cta to-accent';

  return (
    <motion.div 
      className="bg-background rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 h-full border border-background-200/50 overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
    >
      <div className="p-8 flex flex-col h-full justify-between relative overflow-hidden">
        {/* Animated background gradient */}
        <motion.div 
          className={`absolute inset-0 opacity-0 group-hover:opacity-5 bg-gradient-to-br ${gradient}`}
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 0.05 }}
          transition={{ duration: 0.3 }}
        />
        
        <div className="relative z-10">
          <div className="mb-6 relative">
            {/* Icon background with gradient */}
            <div className={`h-16 w-16 rounded-xl flex items-center justify-center bg-gradient-to-br ${gradient} shadow-lg`}>
              <span className="text-background">{service.icon}</span>
            </div>
            
            {/* Animated decorative elements */}
            <motion.div 
              className="absolute w-3 h-3 bg-cta rounded-full -top-1 -right-1 opacity-0 group-hover:opacity-100"
              initial={{ scale: 0 }}
              whileHover={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
            <motion.div 
              className="absolute w-2 h-2 bg-accent rounded-full top-12 -right-2 opacity-0 group-hover:opacity-100"
              initial={{ scale: 0 }}
              whileHover={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            />
          </div>
          
          <h3 className="text-xl font-bold mb-3 text-primary group-hover:text-accent transition-colors">{service.title}</h3>
          <p className="text-subtext mb-5">{service.description}</p>
        </div>
        
        <Link 
          to={`/services#${service.title.toLowerCase().replace(/\s+/g, '-')}`} 
          className="inline-flex items-center text-cta font-medium hover:text-accent transition-colors relative z-10 group"
        >
          Learn more 
          <motion.span
            className="ml-2 inline-block transition-transform group-hover:translate-x-1"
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
        className={`h-1 bg-gradient-to-r ${gradient}`}
        initial={{ width: 0 }}
        whileHover={{ width: "100%" }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};

export default ServiceCard;
