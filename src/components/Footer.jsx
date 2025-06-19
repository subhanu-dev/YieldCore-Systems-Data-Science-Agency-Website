import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaTwitter, FaLinkedinIn, FaFacebookF, FaInstagram, FaYoutube, FaArrowRight } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const footerLinks = [
    {
      title: "Company",
      links: [
        { name: "About Us", path: "/about" },
        { name: "Our Team", path: "/about#team" },
        { name: "Careers", path: "/careers" },
        { name: "Contact", path: "/contact" },
      ]
    },
    {
      title: "Services",
      links: [
        { name: "Data Strategy", path: "/services#data-strategy" },
        { name: "Machine Learning", path: "/services#machine-learning" },
        { name: "Business Intelligence", path: "/services#business-intelligence" },
        { name: "Big Data Solutions", path: "/services#big-data" },
        { name: "AI Automation", path: "/services#ai-automation" },
      ]
    },
    {
      title: "Resources",
      links: [
        { name: "Blog", path: "/blog" },
        { name: "Case Studies", path: "/case-studies" },
        { name: "Whitepapers", path: "/resources#whitepapers" },
        { name: "Webinars", path: "/resources#webinars" },
      ]
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", path: "/privacy" },
        { name: "Terms of Service", path: "/terms" },
        { name: "Cookie Policy", path: "/cookies" },
      ]
    }
  ];

  // Animation variants
  const footerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <footer className="relative bg-secondary-900 text-white pt-20 pb-8 overflow-hidden">
      {/* Wave decoration */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none transform translate-y-[-1px]">
        <svg className="relative w-full h-12" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-white"></path>
        </svg>
      </div>
      
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute top-40 left-0 w-72 h-72 bg-primary-800 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-700 rounded-full opacity-10 blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={footerVariants}
        >
          {/* Brand and info */}
          <motion.div className="lg:col-span-4" variants={itemVariants}>
            <Link to="/" className="inline-block mb-6">
              <span className="text-3xl font-bold text-white">Neuro<span className="text-primary-400">lytix</span></span>
            </Link>
            <p className="text-gray-400 mb-6 max-w-md">
              Transforming businesses through advanced data science and AI solutions.
              We help enterprises unlock the full potential of their data.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors p-2 rounded-full hover:bg-secondary-800">
                <FaTwitter size={18} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors p-2 rounded-full hover:bg-secondary-800">
                <FaLinkedinIn size={18} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors p-2 rounded-full hover:bg-secondary-800">
                <FaFacebookF size={18} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors p-2 rounded-full hover:bg-secondary-800">
                <FaInstagram size={18} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors p-2 rounded-full hover:bg-secondary-800">
                <FaYoutube size={18} />
              </a>
            </div>
          </motion.div>

          {/* Links */}
          {footerLinks.map((column, idx) => (
            <motion.div key={column.title} className="lg:col-span-2" variants={itemVariants}>
              <h4 className="text-white font-semibold text-lg mb-4 relative inline-block">
                {column.title}
                <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-primary-500"></span>
              </h4>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="text-gray-400 hover:text-white transition-colors inline-block py-1 hover:translate-x-1 transform duration-200">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
          
          {/* Newsletter */}
          <motion.div className="lg:col-span-2" variants={itemVariants}>
            <h4 className="text-white font-semibold text-lg mb-4 relative inline-block">
              Stay Updated
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-primary-500"></span>
            </h4>
            <form className="mb-2">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full px-4 py-3 bg-secondary-800 border border-secondary-700 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bg-primary-600 text-white p-2 rounded-md hover:bg-primary-700 transition-colors"
                >
                  <FaArrowRight />
                </button>
              </div>
            </form>
            <p className="text-sm text-gray-500">
              Get our latest insights delivered to your inbox.
            </p>
          </motion.div>
        </motion.div>
        
        {/* Bottom section */}
        <motion.div 
          className="mt-16 pt-8 border-t border-gray-800"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">
              © {currentYear} Neurolytix. All rights reserved.
            </p>
            
            <div className="mt-4 md:mt-0 text-sm text-gray-500 flex gap-6">
              <Link to="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
