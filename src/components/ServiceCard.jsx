import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

const ServiceCard = ({ service, index }) => {
  return (
    <motion.div 
      className="card group hover:shadow-xl"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="p-8">
        <div className="text-4xl mb-5 bg-primary-50 h-16 w-16 flex items-center justify-center rounded-lg text-primary-600">
          {service.icon}
        </div>
        <h3 className="text-xl font-bold mb-3">{service.title}</h3>
        <p className="text-secondary-600 mb-5">{service.description}</p>
        <Link 
          to={`/services#${service.title.toLowerCase().replace(/\s+/g, '-')}`} 
          className="inline-flex items-center text-primary-600 font-medium group-hover:text-primary-700"
        >
          Learn more 
          <FiArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
