import React from 'react';
import { motion } from 'framer-motion';

/**
 * TechStackGrid - Grid display of technology logos with animations
 * 
 * @param {Object} props
 * @param {String} props.className - Additional CSS class names
 * @param {Boolean} props.darkMode - Whether to display in dark mode
 */
const TechStackGrid = ({ className = '', darkMode = false }) => {
  // Tech stack data grouped by category
  const techCategories = [
    {
      name: 'Data Science & ML',
      logos: [
        { name: 'Python', src: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg' },
        { name: 'TensorFlow', src: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/tensorflow/tensorflow-original.svg' },
        { name: 'PyTorch', src: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/pytorch/pytorch-original.svg' },
        { name: 'Scikit-learn', src: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg' },
        { name: 'Pandas', src: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/pandas/pandas-original.svg' },
        { name: 'NumPy', src: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/numpy/numpy-original.svg' }
      ]
    },
    {
      name: 'Big Data',
      logos: [
        { name: 'Hadoop', src: 'https://www.vectorlogo.zone/logos/apache_hadoop/apache_hadoop-icon.svg' },
        { name: 'Spark', src: 'https://www.vectorlogo.zone/logos/apache_spark/apache_spark-icon.svg' },
        { name: 'Kafka', src: 'https://www.vectorlogo.zone/logos/apache_kafka/apache_kafka-icon.svg' },
        { name: 'Elasticsearch', src: 'https://www.vectorlogo.zone/logos/elastic/elastic-icon.svg' }
      ]
    },
    {
      name: 'Cloud & Infrastructure',
      logos: [
        { name: 'AWS', src: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
        { name: 'Google Cloud', src: 'https://www.vectorlogo.zone/logos/google_cloud/google_cloud-icon.svg' },
        { name: 'Azure', src: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/azure/azure-original.svg' },
        { name: 'Docker', src: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg' },
        { name: 'Kubernetes', src: 'https://www.vectorlogo.zone/logos/kubernetes/kubernetes-icon.svg' }
      ]
    },
    {
      name: 'Databases',
      logos: [
        { name: 'PostgreSQL', src: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg' },
        { name: 'MongoDB', src: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg' },
        { name: 'Redis', src: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/redis/redis-original.svg' },
        { name: 'Snowflake', src: 'https://www.vectorlogo.zone/logos/snowflake/snowflake-icon.svg' }
      ]
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const categoryVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        staggerChildren: 0.05
      }
    }
  };

  const logoVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  return (
    <motion.div 
      className={`w-full ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
    >
      {techCategories.map((category, catIndex) => (
        <motion.div key={catIndex} className="mb-12" variants={categoryVariants}>
          <motion.h3 
            className={`text-lg font-medium mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}
            variants={logoVariants}
          >
            {category.name}
          </motion.h3>
          
          <motion.div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {category.logos.map((logo, logoIndex) => (
              <motion.div
                key={logoIndex}
                className={`bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center ${darkMode ? 'bg-opacity-10' : ''}`}
                variants={logoVariants}
                whileHover={{ y: -5, scale: 1.03 }}
              >
                <div className="h-16 flex items-center justify-center mb-3">
                  <img 
                    src={logo.src} 
                    alt={logo.name} 
                    className="max-h-full max-w-[80px] object-contain"
                  />
                </div>
                <p className={`text-xs font-medium text-center ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {logo.name}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default TechStackGrid;