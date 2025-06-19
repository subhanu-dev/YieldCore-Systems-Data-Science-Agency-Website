import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiArrowLeft, FiArrowRight, FiAward, FiTarget, FiCheckCircle, FiBarChart2 } from 'react-icons/fi';

const CaseStudyDetail = () => {
  const { id } = useParams();
  const { scrollYProgress } = useScroll();
  const headerOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  
  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);
  
  // Case study data - in a real app, this would be fetched based on the ID
  const caseStudy = {
    id,
    title: id === 'predictive-maintenance' 
      ? 'Predictive Maintenance for Manufacturing Equipment'
      : id === 'fraud-detection'
      ? 'Real-time Fraud Detection System for Payment Processing'
      : 'AI-Driven Inventory Optimization for Retail Chain',
    client: id === 'predictive-maintenance' 
      ? 'IndustryCorp'
      : id === 'fraud-detection'
      ? 'FinTech Inc.'
      : 'RetailCo',
    industry: id === 'predictive-maintenance' 
      ? 'Manufacturing'
      : id === 'fraud-detection'
      ? 'Financial Services'
      : 'Retail',
    duration: id === 'predictive-maintenance' 
      ? '8 months'
      : id === 'fraud-detection'
      ? '6 months'
      : '5 months',
    heroImage: `https://dummyimage.com/1200x600/083675/ffffff&text=${id.replace(/-/g, '+')}`,
    logo: `https://dummyimage.com/150x50/083675/ffffff&text=${id === 'predictive-maintenance' ? 'IndustryCorp' : id === 'fraud-detection' ? 'FinTech' : 'RetailCo'}`,
    
    challenge: id === 'predictive-maintenance' 
      ? 'IndustryCorp was experiencing significant losses due to unexpected equipment failures, which led to production downtime, emergency maintenance costs, and missed delivery deadlines. Their reactive maintenance approach was costing the company millions annually and damaging customer relationships.'
      : id === 'fraud-detection'
      ? 'FinTech Inc. was struggling with a growing number of fraudulent transactions that were slipping through their rule-based detection system. False positives were also creating friction for legitimate customers, leading to abandoned transactions and reduced customer satisfaction.'
      : 'RetailCo was facing inventory challenges across their 200+ stores nationwide. Overstocking led to increased holding costs and markdowns, while stockouts resulted in lost sales and customer dissatisfaction.',
      
    solution: id === 'predictive-maintenance' 
      ? [
          'Deployed IoT sensors across critical manufacturing equipment to collect real-time operational data',
          'Developed machine learning models that analyze patterns to predict potential failures before they occur',
          'Created an early warning dashboard system for maintenance teams with prioritized alerts',
          'Integrated with maintenance workflow systems for automated scheduling',
          'Implemented a continuous learning system that improves prediction accuracy over time'
        ]
      : id === 'fraud-detection'
      ? [
          'Developed a real-time transaction monitoring system using advanced machine learning algorithms',
          'Created a multi-layered approach combining rule-based filters and AI-driven behavioral analysis',
          'Implemented user behavior profiling to establish normal patterns and identify anomalies',
          'Built a feedback loop system to continuously improve detection accuracy',
          'Designed a risk-scoring system with configurable thresholds for different transaction types'
        ]
      : [
          'Implemented advanced demand forecasting models incorporating multiple variables including seasonality, promotions, and external factors',
          'Developed store-specific inventory optimization algorithms based on local demand patterns',
          'Created an automated replenishment system with dynamic safety stock calculations',
          'Built real-time inventory visibility tools for store managers and executives',
          'Integrated with existing ERP and POS systems for seamless operation'
        ],
        
    approach: id === 'predictive-maintenance' 
      ? 'Our team began with a comprehensive assessment of IndustryCorp\'s equipment failure patterns and maintenance processes. We identified the most critical machinery where failures had the highest financial impact and focused our initial implementation there. The solution was developed in phases, beginning with data collection infrastructure, followed by model development, dashboard implementation, and workflow integration. We worked closely with maintenance teams to incorporate their expertise into the models and ensure the solution fit seamlessly into their workflows.'
      : id === 'fraud-detection'
      ? 'We approached this challenge by first analyzing historical transaction data to identify patterns associated with fraudulent activity. Our data scientists engineered features capturing transaction characteristics, user behaviors, and contextual information. We then developed and tested multiple machine learning models, ultimately selecting an ensemble approach that combined the strengths of different algorithms. The system was deployed in shadow mode initially to fine-tune performance before going live, and we established a continuous monitoring process to adapt to evolving fraud tactics.'
      : 'Our approach combined data science expertise with deep retail domain knowledge. We began by analyzing historical sales data and identifying key drivers of demand variability across different store locations and product categories. We developed customized forecasting models for different product segments based on their specific characteristics. The implementation was rolled out in phases, starting with pilot stores to validate the approach before company-wide deployment. We also conducted extensive training for store managers and staff to ensure effective adoption.',
        
    technologies: id === 'predictive-maintenance' 
      ? ['IoT Sensor Networks', 'Azure IoT Hub', 'Python', 'TensorFlow', 'Power BI', 'Azure Machine Learning']
      : id === 'fraud-detection'
      ? ['Apache Spark', 'Kafka', 'Python', 'AWS SageMaker', 'XGBoost', 'Elasticsearch']
      : ['Python', 'R', 'Prophet', 'Azure Machine Learning', 'Power BI', 'SQL Server'],
        
    results: id === 'predictive-maintenance' 
      ? [
          {
            metric: '37% reduction',
            description: 'in unplanned equipment downtime'
          },
          {
            metric: '$2.4 million',
            description: 'annual maintenance cost savings'
          },
          {
            metric: '18% increase',
            description: 'in overall equipment effectiveness (OEE)'
          },
          {
            metric: '42% reduction',
            description: 'in emergency parts procurement costs'
          }
        ]
      : id === 'fraud-detection'
      ? [
          {
            metric: '99.2% detection rate',
            description: 'for fraudulent transactions'
          },
          {
            metric: '85% reduction',
            description: 'in false positive alerts'
          },
          {
            metric: '$15 million',
            description: 'in prevented fraud losses (first year)'
          },
          {
            metric: '4.3% increase',
            description: 'in transaction approval rates'
          }
        ]
      : [
          {
            metric: '32% reduction',
            description: 'in overall inventory levels'
          },
          {
            metric: '18% decrease',
            description: 'in stockout incidents'
          },
          {
            metric: '$4.7 million',
            description: 'improvement in working capital'
          },
          {
            metric: '22% reduction',
            description: 'in markdown costs'
          }
        ],
        
    testimonial: id === 'predictive-maintenance' 
      ? {
          quote: "Neurolytix's predictive maintenance solution has transformed our operations. We've not only reduced costs but improved our ability to meet customer deadlines. The system continues to get smarter and more valuable over time.",
          author: "Sarah Johnson",
          title: "VP of Operations, IndustryCorp"
        }
      : id === 'fraud-detection'
      ? {
          quote: "The AI-powered fraud detection system has been a game-changer for us. We're catching more fraud while creating a smoother experience for our legitimate customers. The continuous learning capability means we stay ahead of emerging fraud trends.",
          author: "Michael Chen",
          title: "Chief Risk Officer, FinTech Inc."
        }
      : {
          quote: "Working with Neurolytix has completely transformed our inventory management. We're carrying less inventory while providing better product availability. Store managers now have the tools they need to make smarter stocking decisions.",
          author: "James Wilson",
          title: "Supply Chain Director, RetailCo"
        }
  };
  
  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };
  
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary-900 to-primary-700 text-white overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary-600 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-48 -left-48 w-96 h-96 bg-primary-500 rounded-full opacity-20 blur-3xl"></div>
        </div>
        
        <div className="container-custom relative z-10">
          <Link 
            to="/case-studies" 
            className="inline-flex items-center text-primary-100 hover:text-white transition-colors mb-6"
          >
            <FiArrowLeft className="mr-2" /> Back to Case Studies
          </Link>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center mb-6">
                <img 
                  src={caseStudy.logo} 
                  alt={`${caseStudy.client} logo`}
                  className="h-10 bg-white p-1 rounded mr-4"
                />
                <span className="text-lg text-primary-100">{caseStudy.client}</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">{caseStudy.title}</h1>
              
              <div className="flex flex-wrap gap-6 mb-8">
                <div>
                  <p className="text-sm text-primary-200">Industry</p>
                  <p className="font-medium">{caseStudy.industry}</p>
                </div>
                <div>
                  <p className="text-sm text-primary-200">Duration</p>
                  <p className="font-medium">{caseStudy.duration}</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary-300 rounded-lg opacity-20"></div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary-300 rounded-full opacity-20"></div>
              <img 
                src={caseStudy.heroImage} 
                alt={caseStudy.title} 
                className="rounded-xl shadow-2xl relative z-10"
              />
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Challenge Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <motion.div
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-6">The Challenge</h2>
              <div className="bg-gray-50 p-8 rounded-xl">
                <p className="text-lg text-secondary-700 leading-relaxed">
                  {caseStudy.challenge}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Solution Section */}
      <section className="py-16 bg-gradient-to-br from-primary-50 to-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div variants={fadeIn}>
                <h2 className="text-3xl font-bold mb-10">Our Solution</h2>
              </motion.div>
              
              <ul className="space-y-6">
                {caseStudy.solution.map((item, index) => (
                  <motion.li 
                    key={index}
                    className="flex gap-4 items-start bg-white p-6 rounded-xl shadow-sm"
                    variants={fadeIn}
                  >
                    <span className="bg-primary-100 text-primary-700 rounded-full p-2 mt-1">
                      <FiCheckCircle size={20} />
                    </span>
                    <p className="text-lg">{item}</p>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Approach Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <motion.div
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-6">Our Approach</h2>
              <p className="text-lg text-secondary-700 leading-relaxed mb-8">
                {caseStudy.approach}
              </p>
              
              <div className="mt-12">
                <h3 className="text-xl font-bold mb-6">Technologies Used</h3>
                <div className="flex flex-wrap gap-3">
                  {caseStudy.technologies.map((tech, index) => (
                    <span 
                      key={index}
                      className="bg-gray-100 text-secondary-800 rounded-full px-4 py-2 text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Results Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Results & Impact</h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              The implementation delivered significant measurable improvements across key metrics.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {caseStudy.results.map((result, index) => (
              <motion.div 
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-100 text-primary-700 mb-5">
                  <FiBarChart2 size={28} />
                </div>
                <h3 className="text-2xl font-bold text-primary-700 mb-2">{result.metric}</h3>
                <p className="text-secondary-600">{result.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Testimonial Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-primary-900 text-white p-8 md:p-12 rounded-xl relative overflow-hidden"
            >
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary-700 rounded-full opacity-50 transform translate-x-1/2 -translate-y-1/2"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary-700 rounded-full opacity-50 transform -translate-x-1/2 translate-y-1/2"></div>
              
              <div className="relative z-10">
                <div className="text-5xl text-primary-300 mb-6">"</div>
                <p className="text-xl italic mb-8 text-primary-100">
                  {caseStudy.testimonial.quote}
                </p>
                <div>
                  <p className="font-semibold text-white">{caseStudy.testimonial.author}</p>
                  <p className="text-primary-200">{caseStudy.testimonial.title}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Next/Prev Case Studies */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-2xl font-bold mb-8 text-center">Explore More Case Studies</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link 
              to="/case-studies/predictive-maintenance" 
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow flex items-center group"
            >
              <div className="mr-6 p-3 bg-primary-100 rounded-full text-primary-700">
                <FiArrowLeft className="transform group-hover:-translate-x-1 transition-transform" />
              </div>
              <div>
                <p className="text-secondary-600 text-sm mb-1">Previous Case Study</p>
                <h3 className="font-bold">Predictive Maintenance for Manufacturing Equipment</h3>
              </div>
            </Link>
            
            <Link 
              to="/case-studies/fraud-detection" 
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow flex items-center justify-end text-right group"
            >
              <div>
                <p className="text-secondary-600 text-sm mb-1">Next Case Study</p>
                <h3 className="font-bold">Real-time Fraud Detection System</h3>
              </div>
              <div className="ml-6 p-3 bg-primary-100 rounded-full text-primary-700">
                <FiArrowRight className="transform group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-primary-900 rounded-2xl overflow-hidden relative"
          >
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary-800 rounded-full opacity-30 blur-xl"></div>
              <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-primary-700 rounded-full opacity-30 blur-xl"></div>
            </div>
            
            <div className="px-8 py-16 md:px-12 lg:px-16 relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="md:w-2/3">
                <h2 className="text-3xl font-bold text-white mb-4">Ready to Achieve Similar Results?</h2>
                <p className="text-primary-100 text-lg">
                  Let's discuss how our data science expertise can help solve your business challenges.
                </p>
              </div>
              
              <div className="md:w-1/3 text-center md:text-right">
                <Link 
                  to="/contact" 
                  className="inline-flex items-center bg-white text-primary-700 hover:bg-primary-50 px-8 py-3 rounded-lg font-medium transition-colors"
                >
                  Schedule a Consultation
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default CaseStudyDetail;