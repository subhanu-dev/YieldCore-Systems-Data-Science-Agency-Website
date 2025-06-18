import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { IoAnalyticsSharp, IoCodeSlashOutline, IoBarChartOutline, IoServerOutline, IoSpeedometerOutline } from 'react-icons/io5';
import { HiOutlineArrowNarrowRight } from 'react-icons/hi';

const Services = () => {
  // Services data
  const services = [
    {
      id: 'data-strategy',
      title: 'Data Strategy & Consulting',
      description: 'Develop a comprehensive data roadmap aligned with your business objectives.',
      icon: <IoAnalyticsSharp className="h-12 w-12" />,
      benefits: [
        'Identify untapped data opportunities',
        'Align data initiatives with business goals',
        'Create governance frameworks and best practices',
        'Modernize data architecture'
      ],
      process: [
        'Discovery workshop',
        'Current state assessment',
        'Future state architecture design',
        'Implementation roadmap',
        'Value realization framework'
      ],
      caseStudyId: 'fintech-data-strategy'
    },
    {
      id: 'machine-learning',
      title: 'Machine Learning Model Development',
      description: 'Custom AI solutions trained on your specific business data to solve complex problems.',
      icon: <IoCodeSlashOutline className="h-12 w-12" />,
      benefits: [
        'Predictive analytics for business forecasting',
        'Computer vision for image/video analysis',
        'Natural language processing for text data',
        'Anomaly detection for fraud prevention',
        'Recommendation engines for personalization'
      ],
      process: [
        'Problem definition',
        'Data collection and preparation',
        'Algorithm selection and model development',
        'Training and validation',
        'Deployment and integration',
        'Ongoing monitoring and refinement'
      ],
      caseStudyId: 'retail-recommendation-engine'
    },
    {
      id: 'business-intelligence',
      title: 'Business Intelligence Dashboards',
      description: 'Transform raw data into actionable insights through interactive dashboards and visualizations.',
      icon: <IoBarChartOutline className="h-12 w-12" />,
      benefits: [
        'Real-time business performance monitoring',
        'Self-service analytics for all stakeholders',
        'Interactive data exploration',
        'Automated reporting and alerts',
        'Mobile-ready insights'
      ],
      process: [
        'Requirements gathering',
        'Data source integration',
        'Dashboard design and development',
        'Testing and validation',
        'User training and adoption'
      ],
      caseStudyId: 'healthcare-analytics-dashboard'
    },
    {
      id: 'big-data',
      title: 'Big Data Solutions',
      description: 'Harness the power of large-scale data processing and analytics for actionable insights.',
      icon: <IoServerOutline className="h-12 w-12" />,
      benefits: [
        'Scale to handle petabytes of structured and unstructured data',
        'Batch and streaming data processing',
        'Data lake and warehouse implementation',
        'Integration of disparate data sources',
        'Cost-effective cloud-based solutions'
      ],
      process: [
        'Architecture design',
        'Infrastructure setup',
        'ETL pipeline development',
        'Data modeling and optimization',
        'Analytics integration',
        'Performance tuning'
      ],
      caseStudyId: 'telecom-big-data'
    },
    {
      id: 'ai-automation',
      title: 'AI Automation Solutions',
      description: 'Streamline operations and reduce manual effort through intelligent process automation.',
      icon: <IoSpeedometerOutline className="h-12 w-12" />,
      benefits: [
        'Reduce operational costs',
        'Minimize human error',
        'Accelerate business processes',
        'Free up resources for strategic work',
        'Scale operations efficiently'
      ],
      process: [
        'Process analysis and opportunity identification',
        'Solution architecture',
        'AI/ML component development',
        'Workflow automation implementation',
        'Integration with existing systems',
        'Continuous improvement cycle'
      ],
      caseStudyId: 'finance-automation'
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-900 to-primary-700 text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="mb-6 font-bold text-white">Our Services</h1>
            <p className="text-xl text-primary-100">
              End-to-end data science solutions customized for your unique business challenges.
            </p>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.slice(0, 3).map((service, index) => (
              <motion.div 
                key={service.id}
                className="text-center p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="text-primary-600 flex justify-center mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-secondary-600">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Individual Service Sections */}
      {services.map((service, index) => (
        <section 
          id={service.id} 
          key={service.id} 
          className={`section ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
        >
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={index % 2 === 1 ? 'order-2 lg:order-1' : ''}
              >
                <h2 className="text-3xl font-bold mb-6">{service.title}</h2>
                <p className="text-lg text-secondary-600 mb-8">{service.description}</p>
                
                <h3 className="text-xl font-semibold mb-4 text-primary-700">Key Benefits</h3>
                <ul className="space-y-3 mb-8">
                  {service.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start">
                      <span className="mr-2 text-primary-600 mt-1">•</span>
                      <span className="text-secondary-600">{benefit}</span>
                    </li>
                  ))}
                </ul>
                
                <h3 className="text-xl font-semibold mb-4 text-primary-700">Our Approach</h3>
                <ol className="space-y-3 mb-8">
                  {service.process.map((step, i) => (
                    <li key={i} className="flex items-start">
                      <span className="mr-2 font-semibold">{i + 1}.</span>
                      <span className="text-secondary-600">{step}</span>
                    </li>
                  ))}
                </ol>
                
                <Link to={`/case-studies/${service.caseStudyId}`} className="btn btn-primary inline-flex items-center">
                  See this in action <HiOutlineArrowNarrowRight className="ml-2" />
                </Link>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className={index % 2 === 1 ? 'order-1 lg:order-2' : ''}
              >
                <img 
                  src={`https://via.placeholder.com/600x400?text=${service.title.replace(/\s/g, '+')}`}
                  alt={service.title} 
                  className="rounded-lg shadow-xl w-full"
                />
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* Technologies Section */}
      <section className="section bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Technologies We Use</h2>
            <p className="section-subtitle">
              We leverage the latest tools and frameworks to deliver scalable, enterprise-grade solutions.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {['Python', 'TensorFlow', 'PyTorch', 'AWS', 'Azure', 'GCP', 'Spark', 'Hadoop', 'Kubernetes', 'Docker', 'Tableau', 'Power BI'].map((tech, index) => (
              <motion.div
                key={tech}
                className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <img 
                  src={`https://via.placeholder.com/60x60?text=${tech}`} 
                  alt={tech} 
                  className="h-12 w-12 mb-4"
                />
                <span className="text-secondary-800 font-medium">{tech}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-800 text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              Ready to leverage your data for business growth?
            </h2>
            <p className="text-lg text-primary-100 mb-10">
              Let's discuss how our data science expertise can help solve your unique business challenges.
            </p>
            <Link 
              to="/contact" 
              className="btn bg-white text-primary-700 hover:bg-primary-50 btn-lg"
            >
              Schedule a Free Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
