import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

const CaseStudies = () => {
  // Filter options
  const [activeFilter, setActiveFilter] = useState('All');
  const filterOptions = ['All', 'Financial Services', 'Healthcare', 'Retail', 'Manufacturing', 'Technology'];
  
  // Case studies data
  const caseStudies = [
    {
      id: 'predictive-maintenance',
      title: 'Predictive Maintenance for Manufacturing Equipment',
      excerpt: 'Reduced equipment downtime by 37% using IoT sensors and machine learning models to predict maintenance needs.',
      industry: 'Manufacturing',
      results: ['37% downtime reduction', '2.4M annual savings', '18% productivity increase'],
      image: 'https://dummyimage.com/800x600/083675/ffffff&text=Predictive+Maintenance',
      logo: 'https://dummyimage.com/150x50/083675/ffffff&text=IndustryCorp'
    },
    {
      id: 'fraud-detection',
      title: 'Real-time Fraud Detection System for Payment Processing',
      excerpt: 'Developed an AI system that identifies fraudulent transactions in milliseconds with 99.2% accuracy.',
      industry: 'Financial Services',
      results: ['99.2% detection accuracy', '85% false positive reduction', '$15M fraud prevention'],
      image: 'https://dummyimage.com/800x600/083675/ffffff&text=Fraud+Detection',
      logo: 'https://dummyimage.com/150x50/083675/ffffff&text=FinTech'
    },
    {
      id: 'patient-outcomes',
      title: 'Improving Patient Outcomes with Predictive Analytics',
      excerpt: 'Machine learning models helped identify high-risk patients, leading to 28% reduction in readmission rates.',
      industry: 'Healthcare',
      results: ['28% readmission reduction', '15% treatment optimization', '3.2M annual savings'],
      image: 'https://dummyimage.com/800x600/083675/ffffff&text=Healthcare+Analytics',
      logo: 'https://dummyimage.com/150x50/083675/ffffff&text=MedGroup'
    },
    {
      id: 'inventory-optimization',
      title: 'AI-Driven Inventory Optimization for Retail Chain',
      excerpt: 'Implemented demand forecasting and inventory optimization system across 200+ stores nationwide.',
      industry: 'Retail',
      results: ['32% inventory reduction', '18% stockout decrease', '4.7M working capital improvement'],
      image: 'https://dummyimage.com/800x600/083675/ffffff&text=Inventory+Optimization',
      logo: 'https://dummyimage.com/150x50/083675/ffffff&text=RetailCo'
    },
    {
      id: 'cloud-cost-optimization',
      title: 'Cloud Infrastructure Cost Optimization Platform',
      excerpt: 'Built an AI system that continuously monitors and optimizes cloud resource allocation, reducing costs by 42%.',
      industry: 'Technology',
      results: ['42% cost reduction', '28% performance improvement', '$3.5M annual savings'],
      image: 'https://dummyimage.com/800x600/083675/ffffff&text=Cloud+Optimization',
      logo: 'https://dummyimage.com/150x50/083675/ffffff&text=TechCloud'
    },
    {
      id: 'credit-risk',
      title: 'Advanced Credit Risk Models for Loan Origination',
      excerpt: 'Developed machine learning models that improved credit assessment accuracy while reducing processing time.',
      industry: 'Financial Services',
      results: ['24% default rate reduction', '40% faster processing', '$8.2M loss prevention'],
      image: 'https://dummyimage.com/800x600/083675/ffffff&text=Credit+Risk',
      logo: 'https://dummyimage.com/150x50/083675/ffffff&text=LoanCorp'
    }
  ];
  
  // Filter case studies
  const filteredCaseStudies = activeFilter === 'All' 
    ? caseStudies 
    : caseStudies.filter(study => study.industry === activeFilter);
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-900 to-primary-700 text-white relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary-600 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-48 -left-48 w-96 h-96 bg-primary-500 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://dummyimage.com/1920x600/000000/ffffff&text=+')] opacity-10 mix-blend-overlay"></div>
        </div>
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="mb-6 font-bold text-white leading-tight">Case Studies</h1>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Explore how we've helped organizations across industries transform their 
              businesses through data science and AI solutions.
            </p>
          </motion.div>
        </div>
        
        {/* Wave decoration */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none transform">
          <svg className="relative w-full h-12" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M600,112.77C268.63,112.77,0,65.52,0,7.23V120H1200V7.23C1200,65.52,931.37,112.77,600,112.77Z" className="fill-white"></path>
          </svg>
        </div>
      </section>
      
      {/* Filter Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-12 flex-wrap gap-6">
            <div>
              <h2 className="text-2xl font-bold">Our Success Stories</h2>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {filterOptions.map((filter) => (
                <motion.button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeFilter === filter
                      ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30'
                      : 'bg-gray-100 text-secondary-700 hover:bg-gray-200'
                  }`}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  {filter}
                </motion.button>
              ))}
            </div>
          </div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {filteredCaseStudies.map((study, index) => (
              <motion.div
                key={study.id}
                variants={itemVariants}
                className="card group h-full flex flex-col"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={study.image} 
                    alt={study.title} 
                    className="w-full h-56 object-cover object-center transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary-600 text-white text-xs px-3 py-1.5 rounded-full font-medium">
                      {study.industry}
                    </span>
                  </div>
                  <div className="absolute bottom-0 right-0 m-4">
                    <img 
                      src={study.logo} 
                      alt="Client logo" 
                      className="h-8 max-w-[120px] object-contain bg-white/80 backdrop-blur-sm rounded p-1"
                    />
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary-600 transition-colors">
                    <Link to={`/case-studies/${study.id}`} className="block">
                      {study.title}
                    </Link>
                  </h3>
                  
                  <p className="text-secondary-600 mb-6 flex-grow">{study.excerpt}</p>
                  
                  <div className="mt-auto">
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-secondary-600 uppercase tracking-wider mb-3">Results</h4>
                      <div className="flex flex-wrap gap-2">
                        {study.results.map((result, i) => (
                          <span key={i} className="bg-primary-50 text-primary-700 text-sm px-3 py-1 rounded-full">
                            {result}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <Link 
                      to={`/case-studies/${study.id}`} 
                      className="inline-flex items-center text-primary-600 font-medium hover:text-primary-700 group"
                    >
                      View case study 
                      <FiArrowRight className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
          
          {filteredCaseStudies.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-secondary-600 text-lg">No case studies found in this industry.</p>
              <button 
                onClick={() => setActiveFilter('All')}
                className="mt-4 text-primary-600 font-medium hover:text-primary-700"
              >
                View all case studies
              </button>
            </div>
          )}
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="bg-primary-900 text-white p-8 md:p-12 lg:p-16 rounded-2xl relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-primary-700 rounded-full opacity-30 blur-3xl"></div>
              <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary-800 rounded-full opacity-20 blur-3xl"></div>
            </div>
            
            <div className="relative z-10 max-w-3xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Ready to Transform Your Business with Data?</h2>
                <p className="text-lg text-primary-100 mb-10">
                  Learn how our data science and AI solutions can help you overcome challenges, 
                  seize opportunities, and achieve measurable business outcomes.
                </p>
                <Link 
                  to="/contact" 
                  className="inline-flex items-center bg-white text-primary-700 hover:bg-primary-50 px-8 py-3 rounded-lg font-medium transition-colors group"
                >
                  Schedule a Free Consultation 
                  <FiArrowRight className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CaseStudies;
