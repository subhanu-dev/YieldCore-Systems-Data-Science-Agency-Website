import React, { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * TechStack - Animated tech stack display with logos
 */
const TechStack = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  
  // Tech stack categories
  const categories = [
    { id: 'all', name: 'All Technologies' },
    { id: 'data-science', name: 'Data Science & ML' },
    { id: 'big-data', name: 'Big Data' },
    { id: 'cloud', name: 'Cloud & Infrastructure' },
    { id: 'database', name: 'Databases' }
  ];
  
  // Tech logos with metadata
  const logos = [
    // Data Science & ML
    { 
      src: "https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg", 
      alt: "Python", 
      category: "data-science"
    },
    { 
      src: "https://raw.githubusercontent.com/devicons/devicon/master/icons/tensorflow/tensorflow-original.svg", 
      alt: "TensorFlow", 
      category: "data-science"
    },
    { 
      src: "https://raw.githubusercontent.com/devicons/devicon/master/icons/pytorch/pytorch-original.svg", 
      alt: "PyTorch", 
      category: "data-science"
    },
    { 
      src: "https://raw.githubusercontent.com/devicons/devicon/master/icons/pandas/pandas-original.svg", 
      alt: "Pandas", 
      category: "data-science"
    },
    { 
      src: "https://raw.githubusercontent.com/devicons/devicon/master/icons/numpy/numpy-original.svg", 
      alt: "NumPy", 
      category: "data-science"
    },
    { 
      src: "https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg", 
      alt: "scikit-learn", 
      category: "data-science"
    },
    { 
      src: "https://seaborn.pydata.org/_images/logo-mark-lightbg.svg", 
      alt: "Seaborn", 
      category: "data-science"
    },
    
    // Big Data
    { 
      src: "https://raw.githubusercontent.com/devicons/devicon/master/icons/apache/apache-original.svg", 
      alt: "Apache", 
      category: "big-data"
    },
    { 
      src: "https://www.vectorlogo.zone/logos/apache_hadoop/apache_hadoop-icon.svg", 
      alt: "Hadoop", 
      category: "big-data"
    },
    { 
      src: "https://www.vectorlogo.zone/logos/apache_spark/apache_spark-icon.svg", 
      alt: "Spark", 
      category: "big-data"
    },
    { 
      src: "https://www.vectorlogo.zone/logos/apache_kafka/apache_kafka-icon.svg", 
      alt: "Kafka", 
      category: "big-data"
    },
    { 
      src: "https://www.vectorlogo.zone/logos/elastic/elastic-icon.svg", 
      alt: "Elasticsearch", 
      category: "big-data"
    },
    
    // Cloud & Infrastructure
    { 
      src: "https://raw.githubusercontent.com/devicons/devicon/master/icons/amazonwebservices/amazonwebservices-original-wordmark.svg", 
      alt: "AWS", 
      category: "cloud"
    },
    { 
      src: "https://www.vectorlogo.zone/logos/google_cloud/google_cloud-icon.svg", 
      alt: "GCP", 
      category: "cloud"
    },
    { 
      src: "https://raw.githubusercontent.com/devicons/devicon/master/icons/azure/azure-original.svg", 
      alt: "Azure", 
      category: "cloud"
    },
    { 
      src: "https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg", 
      alt: "Docker", 
      category: "cloud"
    },
    { 
      src: "https://www.vectorlogo.zone/logos/kubernetes/kubernetes-icon.svg", 
      alt: "Kubernetes", 
      category: "cloud"
    },
    { 
      src: "https://raw.githubusercontent.com/devicons/devicon/master/icons/linux/linux-original.svg", 
      alt: "Linux", 
      category: "cloud"
    },
    
    // Databases
    { 
      src: "https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg", 
      alt: "PostgreSQL", 
      category: "database"
    },
    { 
      src: "https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg", 
      alt: "MongoDB", 
      category: "database"
    },
    { 
      src: "https://www.vectorlogo.zone/logos/snowflake/snowflake-icon.svg", 
      alt: "Snowflake", 
      category: "database"
    },
    { 
      src: "https://raw.githubusercontent.com/devicons/devicon/master/icons/redis/redis-original.svg", 
      alt: "Redis", 
      category: "database"
    },
    { 
      src: "https://www.vectorlogo.zone/logos/sqlite/sqlite-icon.svg", 
      alt: "SQLite", 
      category: "database"
    }
  ];
  
  // Filter logos based on active category
  const filteredLogos = activeCategory === 'all' 
    ? logos 
    : logos.filter(logo => logo.category === activeCategory);
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };
  
  return (
    <div className="w-full py-12">
      {/* Category filter */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {categories.map(category => (
          <motion.button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeCategory === category.id
                ? 'bg-[#1ee8a1] text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {category.name}
            {activeCategory === category.id && (
              <motion.span
                className="absolute inset-0 rounded-full"
                layoutId="activeCategoryBackground"
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                style={{ zIndex: -1 }}
              />
            )}
          </motion.button>
        ))}
      </div>
      
      {/* Logo grid */}
      <motion.div 
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        key={activeCategory} // Force re-render on category change
      >
        {filteredLogos.map((logo, index) => (
          <motion.div
            key={`${logo.alt}-${index}`}
            className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300"
            variants={itemVariants}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
              y: -5
            }}
          >
            <motion.div
              className="h-16 flex items-center justify-center"
              whileHover={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 0.5 }}
            >
              <img 
                src={logo.src} 
                alt={logo.alt} 
                className="max-h-full max-w-full object-contain"
              />
            </motion.div>
            <p className="mt-4 text-sm text-gray-600 text-center font-medium">{logo.alt}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default TechStack;