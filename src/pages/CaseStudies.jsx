import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const CaseStudies = () => {
  // Case studies data
  const caseStudies = [
    {
      id: 'fintech-data-strategy',
      title: 'Data Strategy Transformation for Global Fintech',
      industry: 'Financial Services',
      service: 'Data Strategy & Consulting',
      challenge: 'Fragmented data systems leading to inconsistent reporting and decision-making delays',
      outcome: '47% faster insights delivery and $2.5M annual cost savings',
      image: 'https://via.placeholder.com/600x400?text=Fintech+Case+Study'
    },
    {
      id: 'retail-recommendation-engine',
      title: 'AI-Powered Product Recommendations for E-Commerce Giant',
      industry: 'Retail',
      service: 'Machine Learning Model Development',
      challenge: 'Low conversion rates and personalization challenges across diverse customer segments',
      outcome: '32% increase in add-to-cart rate and 24% higher average order value',
      image: 'https://via.placeholder.com/600x400?text=Retail+Case+Study'
    },
    {
      id: 'healthcare-analytics-dashboard',
      title: 'Real-time Patient Outcome Analytics for Hospital Network',
      industry: 'Healthcare',
      service: 'Business Intelligence Dashboards',
      challenge: 'Inability to monitor patient care metrics across 12 facilities in real-time',
      outcome: '18% reduction in readmission rates and improved compliance reporting',
      image: 'https://via.placeholder.com/600x400?text=Healthcare+Case+Study'
    },
    {
      id: 'telecom-big-data',
      title: 'Network Performance Optimization Using Big Data',
      industry: 'Telecommunications',
      service: 'Big Data Solutions',
      challenge: 'Processing petabytes of network data to identify optimization opportunities',
      outcome: '28% reduction in network outages and $4.2M saved in maintenance costs',
      image: 'https://via.placeholder.com/600x400?text=Telecom+Case+Study'
    },
    {
      id: 'finance-automation',
      title: 'Intelligent Automation for Financial Reporting Process',
      industry: 'Banking',
      service: 'AI Automation Solutions',
      challenge: 'Manual reporting processes requiring 200+ person-hours per month',
      outcome: '93% reduction in manual effort and elimination of compliance errors',
      image: 'https://via.placeholder.com/600x400?text=Finance+Case+Study'
    },
    {
      id: 'manufacturing-predictive-maintenance',
      title: 'Predictive Maintenance for Industrial Equipment',
      industry: 'Manufacturing',
      service: 'Machine Learning Model Development',
      challenge: 'Frequent unexpected equipment failures causing costly production downtime',
      outcome: '72% of failures predicted 2+ weeks in advance, saving $3.8M annually',
      image: 'https://via.placeholder.com/600x400?text=Manufacturing+Case+Study'
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-900 to-primary-700 text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="mb-6 font-bold text-white">Case Studies</h1>
            <p className="text-xl text-primary-100">
              Real-world examples of how our data science solutions have delivered measurable business impact.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="container-custom">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button className="px-4 py-2 bg-primary-600 text-white rounded-md">All Industries</button>
            <button className="px-4 py-2 hover:bg-gray-100 rounded-md">Financial Services</button>
            <button className="px-4 py-2 hover:bg-gray-100 rounded-md">Healthcare</button>
            <button className="px-4 py-2 hover:bg-gray-100 rounded-md">Retail</button>
            <button className="px-4 py-2 hover:bg-gray-100 rounded-md">Manufacturing</button>
            <button className="px-4 py-2 hover:bg-gray-100 rounded-md">Telecommunications</button>
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="section bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <motion.div 
                key={study.id}
                className="bg-white rounded-lg overflow-hidden shadow-lg transition-transform duration-300 hover:-translate-y-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="relative">
                  <img 
                    src={study.image} 
                    alt={study.title} 
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-primary-600 text-white text-xs px-2 py-1 rounded">
                    {study.industry}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3 line-clamp-2">
                    {study.title}
                  </h3>
                  <span className="text-sm text-primary-600 font-medium mb-4 block">
                    {study.service}
                  </span>
                  
                  <div className="space-y-3 mb-6">
                    <div>
                      <span className="text-sm font-semibold text-secondary-700">Challenge:</span>
                      <p className="text-secondary-600 text-sm">{study.challenge}</p>
                    </div>
                    <div>
                      <span className="text-sm font-semibold text-secondary-700">Outcome:</span>
                      <p className="text-secondary-600 text-sm">{study.outcome}</p>
                    </div>
                  </div>
                  
                  <Link 
                    to={`/case-studies/${study.id}`}
                    className="btn btn-secondary w-full justify-center"
                  >
                    Read Full Case Study
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="bg-primary-800 rounded-xl shadow-lg p-8 md:p-12 lg:p-16">
            <div className="flex flex-col lg:flex-row items-center justify-between">
              <div className="lg:w-2/3 mb-8 lg:mb-0">
                <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white">
                  Ready to be our next success story?
                </h3>
                <p className="text-lg text-primary-100">
                  Let's discuss how our data science solutions can address your specific business challenges.
                </p>
              </div>
              <Link 
                to="/contact" 
                className="btn bg-white text-primary-700 hover:bg-primary-50"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CaseStudies;
