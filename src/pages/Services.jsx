import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FiDatabase, FiBriefcase, FiTrendingUp, FiLayers, 
  FiCpu, FiBarChart2, FiActivity, FiPieChart, 
  FiServer, FiCode, FiMonitor, FiZap
} from 'react-icons/fi';
import AnimatedSection, { 
  AnimatedBadge, 
  AnimatedHeading, 
  AnimatedGradientText,
  AnimatedCard,
  AnimatedItem,
  AnimatedIcon
} from '../components/AnimatedSection';
import AnimatedButton from '../components/AnimatedButton';
import Button from '../components/Button';
import { useAnimations } from '../context/AnimationsContext';
import TypedText from '../components/TypedText';
import TechStack from '../components/TechStack.jsx';

const Services = () => {
  const { registerTypingElement, registerCircleProgress } = useAnimations();
  const typingTextRef = useRef(null);
  const serviceProgressRefs = useRef(Array(4).fill(null));
  const parallaxRefs = useRef([]);
  
  useEffect(() => {
    // Initialize typing effect for hero section
    let typingCleanup;
    if (typingTextRef.current) {
      typingCleanup = registerTypingElement('services-typing', typingTextRef.current, [
        'Advanced Analytics', 
        'Machine Learning',
        'AI Development',
        'Data Infrastructure',
        'Predictive Modeling'
      ]);
    }
    
    // Initialize circular progress charts
    serviceProgressRefs.current.forEach((ref, index) => {
      if (ref) {
        const values = [92, 87, 95, 89];
        registerCircleProgress(`service-progress-${index}`, ref, values[index % values.length], {
          color: '#1ee8a1',
          bgColor: 'rgba(30, 232, 161, 0.2)'
        });
      }
    });
    
    return () => {
      if (typingCleanup) typingCleanup();
    };
  }, [registerTypingElement, registerCircleProgress]);

  // Main services data
  const mainServices = [
    {
      icon: <FiDatabase />,
      title: 'Data Analytics',
      description: 'Transform raw data into actionable insights with our comprehensive analytics solutions.',
      features: ['Exploratory Data Analysis', 'Business Intelligence', 'Custom Dashboards', 'Trend Analysis']
    },
    {
      icon: <FiCpu />,
      title: 'Machine Learning',
      description: 'Leverage ML algorithms to identify patterns, make predictions, and automate decisions.',
      features: ['Supervised Learning', 'Unsupervised Learning', 'Neural Networks', 'Model Deployment']
    },
    {
      icon: <FiServer />,
      title: 'Data Engineering',
      description: 'Build robust data pipelines and infrastructure to handle your organization\'s data needs.',
      features: ['ETL Development', 'Database Design', 'Data Warehousing', 'Big Data Processing']
    },
    {
      icon: <FiBriefcase />,
      title: 'Data Strategy',
      description: 'Develop comprehensive data strategies aligned with your business objectives.',
      features: ['Data Maturity Assessment', 'Roadmap Development', 'Data Governance', 'Policy Creation']
    }
  ];

  // All services data
  const allServices = [
    {
      icon: <FiPieChart />,
      title: 'Predictive Analytics',
      description: 'Forecast future trends and behaviors to make proactive business decisions.'
    },
    {
      icon: <FiBarChart2 />,
      title: 'Business Intelligence',
      description: 'Transform data into interactive dashboards and reports for better decision making.'
    },
    {
      icon: <FiLayers />,
      title: 'Data Architecture',
      description: 'Design scalable data infrastructure that grows with your organization.'
    },
    {
      icon: <FiActivity />,
      title: 'Real-time Analytics',
      description: 'Monitor and analyze data streams as events happen for immediate insights.'
    },
    {
      icon: <FiCode />,
      title: 'MLOps',
      description: 'Streamline the deployment, monitoring, and management of ML models in production.'
    },
    {
      icon: <FiTrendingUp />,
      title: 'Performance Optimization',
      description: 'Enhance operational efficiency through data-powered process improvements.'
    },
    {
      icon: <FiMonitor />,
      title: 'Computer Vision',
      description: 'Extract insights from images and videos using advanced CV algorithms.'
    },
    {
      icon: <FiZap />,
      title: 'NLP Solutions',
      description: 'Process and analyze natural language data for text analytics and conversational AI.'
    }
  ];

  // Process steps
  const processSteps = [
    {
      title: 'Discovery',
      description: 'We analyze your business objectives and existing data landscape.',
      icon: <FiDatabase size={24} />
    },
    {
      title: 'Solution Design',
      description: 'Our experts design a tailored approach to meet your specific needs.',
      icon: <FiLayers size={24} />
    },
    {
      title: 'Implementation',
      description: 'We build and deploy your solution using agile methodologies.',
      icon: <FiCode size={24} />
    },
    {
      title: 'Optimization',
      description: 'Continuous refinement ensures optimal performance and ROI.',
      icon: <FiTrendingUp size={24} />
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden">
        {/* Background animations */}
        
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.span 
              className="inline-block px-3 py-1 bg-[#1ee8a1] bg-opacity-20 text-[#1ee8a1] rounded-full text-sm font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              OUR SERVICES
            </motion.span>
            
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Advanced <span className="text-[#1ee8a1]">
                <TypedText 
                  phrases={[
                    'Machine Learning', 
                    'Big Data Analytics', 
                    'Business Intelligence', 
                    'Artificial Intelligence'
                  ]}
                  typingSpeed={80}
                  deletingSpeed={40}
                  delayAfterType={2000}
                  delayAfterDelete={500}
                />
              </span> Solutions
            </motion.h1>
            
            <motion.p 
              className="text-xl text-gray-300 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              We help businesses harness the power of their data through custom solutions
              designed to drive growth, efficiency, and innovation.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-col sm:flex-row justify-center gap-4"
            >
              <AnimatedButton 
                id="services-consultation" 
                magnetic 
                animateArrow 
                spotlight
              >
                <Button 
                  to="/contact" 
                  variant="primary" 
                  className="bg-[#1ee8a1] text-black hover:bg-opacity-90"
                >
                  Request Consultation
                </Button>
              </AnimatedButton>
              
              <AnimatedButton id="services-process">
                <Button 
                  to="#process" 
                  variant="outline" 
                  className="border-white text-white hover:bg-white hover:bg-opacity-10"
                >
                  Our Process
                </Button>
              </AnimatedButton>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Main Services Section */}
      <AnimatedSection 
        id="main-services"
        className="py-20 bg-white"
      >
        {(itemVariants) => (
          <div className="container-custom">
            <div className="text-center mb-16">
              <AnimatedBadge 
                text="Core Expertise" 
                variants={itemVariants}
                className="mx-auto"
              />
              
              <AnimatedHeading
                text="Our Primary Service Offerings"
                variants={itemVariants}
                className="text-center"
              />
              
              <AnimatedItem 
                variants={itemVariants}
                className="max-w-2xl mx-auto text-lg text-gray-600"
              >
                We deliver end-to-end solutions across the entire data science lifecycle, from strategy and infrastructure to algorithm development and deployment.
              </AnimatedItem>
            </div>
            
            {/* Main services cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              {mainServices.map((service, index) => (
                <AnimatedCard
                  key={index}
                  variants={itemVariants}
                  className="p-8 flex flex-col h-full"
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex items-start gap-6">
                    <AnimatedIcon 
                      icon={service.icon} 
                      className="text-[#1ee8a1] flex-shrink-0" 
                    />
                    
                    <div>
                      <h3 className="text-2xl font-bold mb-3 group-hover:text-[#1ee8a1] transition-colors">
                        {service.title}
                      </h3>
                      
                      <p className="text-gray-600 mb-6">
                        {service.description}
                      </p>
                      
                      <ul className="space-y-2 mb-6">
                        {service.features.map((feature, i) => (
                          <li key={i} className="flex items-center">
                            <span className="w-1.5 h-1.5 bg-[#1ee8a1] rounded-full mr-2"></span>
                            <span className="text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <div className="mt-auto pt-6 border-t border-gray-100">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Success Rate</span>
                      <span className="text-sm text-[#1ee8a1] font-medium">{90 + index}%</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full mt-2">
                      <motion.div 
                        className="h-full bg-[#1ee8a1] rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${90 + index}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 }}
                      ></motion.div>
                    </div>
                  </div>
                </AnimatedCard>
              ))}
            </div>
            
            <div className="text-center">
              <AnimatedButton 
                id="services-all"
                variants={itemVariants}
              >
                <Button 
                  to="#all-services" 
                  variant="outline" 
                  className="border-[#1ee8a1] text-[#1ee8a1] hover:bg-[#1ee8a1] hover:bg-opacity-5"
                >
                  Explore All Services
                </Button>
              </AnimatedButton>
            </div>
          </div>
        )}
      </AnimatedSection>

      {/* Process Section */}
      <AnimatedSection 
        id="process"
        className="py-20 bg-gray-50"
        enableDataFlow
      >
        {(itemVariants) => (
          <div className="container-custom">
            <div className="text-center mb-16">
              <AnimatedBadge 
                text="Our Approach" 
                variants={itemVariants}
                className="mx-auto"
              />
              
              <AnimatedHeading
                text="Our Proven Delivery Process"
                variants={itemVariants}
                className="text-center"
              />
              
              <AnimatedItem 
                variants={itemVariants}
                className="max-w-2xl mx-auto text-lg text-gray-600"
              >
                We follow a structured yet flexible methodology that ensures successful outcomes for every project we undertake.
              </AnimatedItem>
            </div>
            
            {/* Process steps timeline */}
            <div className="max-w-4xl mx-auto">
              <div className="relative">
                {/* Connector line */}
                <motion.div 
                  className="absolute top-0 left-12 h-full w-1 bg-gradient-to-b from-[#1ee8a1] to-blue-500 md:left-1/2 md:-translate-x-1/2"
                  initial={{ height: 0 }}
                  whileInView={{ height: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                ></motion.div>
                
                {/* Steps */}
                {processSteps.map((step, index) => (
                  <div 
                    key={index}
                    className={`flex flex-col md:flex-row items-center gap-8 mb-16 last:mb-0 ${
                      index % 2 !== 0 ? 'md:flex-row-reverse' : ''
                    }`}
                  >
                    {/* Step circle */}
                    <motion.div 
                      className="flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-[#1ee8a1] to-[#4dabf7] text-white z-10 flex-shrink-0"
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.2 }}
                      whileHover={{ 
                        scale: 1.1,
                        boxShadow: "0 0 20px rgba(30, 232, 161, 0.5)"
                      }}
                    >
                      <div className="text-center">
                        <div className="text-3xl font-bold">{index + 1}</div>
                        <div className="text-sm font-medium">{step.title}</div>
                      </div>
                    </motion.div>
                    
                    {/* Step content */}
                    <motion.div
                      className={`flex-1 md:max-w-[calc(50%-3rem)] p-6 bg-white rounded-lg shadow-lg ${
                        index % 2 === 0 ? 'md:text-right' : ''
                      }`}
                      initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.2 + 0.2 }}
                      whileHover={{ y: -5, boxShadow: "0 12px 20px rgba(0,0,0,0.1)" }}
                    >
                      <div className="flex items-center gap-3 mb-4 justify-start md:justify-start">
                        <span className={`inline-block ${index % 2 === 0 ? 'md:order-1' : ''}`}>
                          {step.icon}
                        </span>
                        <h3 className="text-xl font-bold">{step.title}</h3>
                      </div>
                      <p className="text-gray-600">{step.description}</p>
                      
                      {/* Service success rate circular progress */}
                      <div className="mt-6 flex justify-center">
                        <svg 
                          className="w-20 h-20" 
                          ref={el => serviceProgressRefs.current[index] = el}
                        ></svg>
                      </div>
                    </motion.div>
                    
                    <div className="hidden md:block md:w-[calc(50%-3rem)]"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </AnimatedSection>

      {/* All Services Section */}
      <AnimatedSection 
        id="all-services"
        className="py-20 bg-white"
        enableBlobs
        blobColor="rgba(30, 232, 161, 0.5)"
      >
        {(itemVariants) => (
          <div className="container-custom">
            <div className="text-center mb-16">
              <AnimatedBadge 
                text="All Services" 
                variants={itemVariants}
                className="mx-auto"
              />
              
              <AnimatedHeading
                text="Our Complete Service Catalog"
                variants={itemVariants}
                className="text-center"
              />
              
              <AnimatedItem 
                variants={itemVariants}
                className="max-w-2xl mx-auto text-lg text-gray-600"
              >
                We offer a wide range of specialized data science services to meet diverse business needs.
              </AnimatedItem>
            </div>
            
            {/* All services grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {allServices.map((service, index) => (
                <AnimatedCard
                  key={index}
                  variants={itemVariants}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{
                    y: -10,
                    boxShadow: "0 15px 30px rgba(0,0,0,0.1)",
                    backgroundColor: "rgba(30, 232, 161, 0.03)"
                  }}
                >
                  <AnimatedIcon 
                    icon={service.icon} 
                    className="text-[#1ee8a1]"
                    variants={itemVariants}
                  />
                  
                  <h3 className="text-xl font-bold mb-3 group-hover:text-[#1ee8a1] transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600">
                    {service.description}
                  </p>
                  
                  <div className="mt-6 flex justify-end">
                    <motion.div
                      className="w-8 h-8 rounded-full bg-[#1ee8a1] bg-opacity-10 flex items-center justify-center text-[#1ee8a1] cursor-pointer"
                      whileHover={{ scale: 1.2, backgroundColor: "rgba(30, 232, 161, 0.2)" }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <span className="text-lg font-bold">+</span>
                    </motion.div>
                  </div>
                </AnimatedCard>
              ))}
            </div>
          </div>
        )}
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection 
        id="services-cta"
        className="py-20 bg-gradient-to-br from-gray-900 to-black text-white"
        enableParticles
        particleOptions={{ count: 15, colorBase: '#1ee8a1' }}
        enableDataFlow
      >
        {(itemVariants) => (
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center">
              <AnimatedBadge 
                text="Get Started" 
                variants={itemVariants}
                className="mx-auto"
              />
              
              <AnimatedGradientText
                text="Ready to Transform Your Data Strategy?"
                className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
                variants={itemVariants}
              />
              
              <AnimatedItem 
                variants={itemVariants}
                className="text-lg text-gray-300 mb-8"
              >
                Schedule a consultation with our data science experts to discuss your unique challenges and how we can help you achieve your business objectives.
              </AnimatedItem>
              
              <AnimatedButton 
                id="services-cta-button" 
                magnetic 
                animateArrow 
                spotlight
                variants={itemVariants}
              >
                <Button 
                  to="/contact" 
                  variant="primary" 
                  className="bg-gradient-to-r from-[#1ee8a1] to-[#4dabf7] text-white hover:shadow-lg hover:shadow-[#1ee8a1]/20"
                >
                  Book a Free Consultation
                </Button>
              </AnimatedButton>
            </div>
          </div>
        )}
      </AnimatedSection>
    </>
  );
};

export default Services;
