import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiBarChart2, FiCpu, FiDatabase, FiPieChart, FiTrendingUp } from 'react-icons/fi';
import Button from '../components/Button';

const Services = () => {
  // Animation references
  const servicesRef = useRef(null);
  const isServicesInView = useInView(servicesRef, { once: true, amount: 0.2 });
  
  // Services data
  const services = [
    {
      id: 'data-strategy',
      icon: <FiBarChart2 className="w-8 h-8" />,
      title: "Data Strategy & Consulting",
      description: "Building comprehensive data roadmaps aligned with your business objectives to maximize the value of your data assets.",
      features: [
        "Data maturity assessments",
        "Data governance frameworks",
        "Technology stack evaluation",
        "Data integration strategies",
        "ROI analysis for data initiatives"
      ],
      color: "from-blue-500 to-cyan-400",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 'machine-learning',
      icon: <FiCpu className="w-8 h-8" />,
      title: "Machine Learning Model Development",
      description: "Creating custom AI solutions trained on your specific business data to solve complex problems and automate decision-making.",
      features: [
        "Predictive analytics models", 
        "Natural language processing",
        "Computer vision solutions", 
        "Recommendation engines",
        "Anomaly detection systems"
      ],
      color: "from-violet-500 to-purple-500",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 'business-intelligence',
      icon: <FiPieChart className="w-8 h-8" />,
      title: "Business Intelligence Dashboards",
      description: "Transforming raw data into actionable insights through interactive dashboards and visualizations that drive better decisions.",
      features: [
        "Interactive data visualizations",
        "Real-time KPI tracking",
        "Custom dashboard development",
        "Data storytelling",
        "Executive reporting systems"
      ],
      color: "from-amber-500 to-orange-400",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 'big-data',
      icon: <FiDatabase className="w-8 h-8" />,
      title: "Big Data Solutions",
      description: "Harnessing the power of large-scale data processing to extract valuable insights from massive and complex datasets.",
      features: [
        "Distributed computing architectures",
        "Data lake implementation",
        "Stream processing systems",
        "Scalable ETL pipelines",
        "Cloud-based data platforms"
      ],
      color: "from-emerald-500 to-green-400",
      image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 'ai-automation',
      icon: <FiTrendingUp className="w-8 h-8" />,
      title: "AI Automation Solutions",
      description: "Leveraging artificial intelligence to automate repetitive tasks, optimize workflows, and increase operational efficiency.",
      features: [
        "Intelligent process automation",
        "Document processing with AI",
        "Conversational AI assistants",
        "Automated decision systems",
        "Robotic process automation"
      ],
      color: "from-rose-500 to-pink-500",
      image: "https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=800&q=80"
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      }
    }
  };

  // Define process steps separately to avoid syntax issues in JSX
  const processSteps = [
    { 
      title: "Discovery & Planning", 
      description: "We start by understanding your business goals and data environment to define clear objectives and success metrics.",
      icon: "🔍"
    },
    { 
      title: "Data Acquisition & Integration", 
      description: "We collect, clean, and integrate data from various sources to create a unified foundation for analysis.",
      icon: "📊"
    },
    { 
      title: "Model Development & Testing", 
      description: "Our experts develop and rigorously test custom algorithms and models tailored to your specific needs.",
      icon: "⚙️"
    },
    { 
      title: "Deployment & Integration", 
      description: "We implement solutions into your existing infrastructure with minimal disruption to your operations.",
      icon: "🚀"
    },
    { 
      title: "Monitoring & Optimization", 
      description: "We continuously monitor performance and refine models to ensure long-term success and ROI.",
      icon: "📈"
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-900 to-primary-700 text-white relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary-600 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-48 -left-48 w-96 h-96 bg-primary-500 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://dummyimage.com/1920x600/000000/ffffff&text=+')] opacity-10 mix-blend-overlay"></div>
          <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1500&q=80" className="absolute inset-0 w-full h-full object-cover opacity-20 z-0" alt="Services background" />
        </div>
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="mb-6 font-bold text-white leading-tight">Our Services</h1>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Comprehensive data science solutions designed to transform your business with cutting-edge technology and expert insights.
            </p>
          </motion.div>
        </div>
        
        {/* Wave decoration */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none transform rotate-180">
          <svg className="relative w-full h-12" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-white"></path>
          </svg>
        </div>
      </section>
      
      {/* Services Overview */}
      <section className="py-20 bg-white" id="services">
        <div className="container-custom">
          <motion.div 
            ref={servicesRef}
            variants={containerVariants}
            initial="hidden"
            animate={isServicesInView ? "visible" : "hidden"}
            className="space-y-32"
          >
            {services.map((service, index) => (
              <motion.div 
                key={service.id} 
                id={service.id} 
                variants={itemVariants} 
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-16 items-center`}
              >
                {/* Service image */}
                <div className="lg:w-1/2 relative">
                  <div className={`absolute -top-10 -left-10 w-24 h-24 rounded-xl bg-gradient-to-r ${service.color} opacity-20`}></div>
                  <div className={`absolute -bottom-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-r ${service.color} opacity-10`}></div>
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-auto rounded-xl shadow-xl relative z-10"
                  />
                </div>
                
                {/* Service content */}
                <div className="lg:w-1/2">
                  <div className={`inline-flex items-center justify-center p-4 rounded-lg bg-gradient-to-r ${service.color} text-white mb-6`}>
                    {service.icon}
                  </div>
                  <h2 className="text-3xl font-bold mb-4">{service.title}</h2>
                  <p className="text-lg text-secondary-600 mb-6">{service.description}</p>
                  
                  <h3 className="text-xl font-semibold mb-3">Key Features</h3>
                  <ul className="space-y-2 mb-8">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center">
                        <div className={`h-2 w-2 rounded-full bg-gradient-to-r ${service.color} mr-3`}></div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button to={`/contact?service=${service.id}`} variant="outline" className="group">
                    <span className="flex items-center gap-2">Learn more about this service <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" /></span>
                  </Button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      
      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-title">Our Data Science Process</h2>
              <p className="section-subtitle">
                We follow a systematic approach to solving complex data problems, ensuring reliable 
                and valuable insights for your business.
              </p>
            </motion.div>
          </div>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary-100"></div>
            
            {/* Timeline items */}
            {processSteps.map((step, index) => (
              <motion.div 
                key={index}
                className={`flex items-center mb-16 last:mb-0 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                {/* Step content */}
                <div className={`md:w-5/12 ${index % 2 === 0 ? 'md:text-right md:pr-16' : 'md:text-left md:pl-16'}`}>
                  <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                  <p className="text-secondary-600">{step.description}</p>
                </div>
                
                {/* Center icon */}
                <div className="hidden md:flex w-2/12 justify-center">
                  <div className="bg-primary-600 w-12 h-12 rounded-full flex items-center justify-center text-white text-xl shadow-lg">
                    <span>{step.icon}</span>
                  </div>
                </div>
                
                {/* Right space for even items, left space for odd items */}
                <div className="md:w-5/12"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="bg-gradient-to-br from-primary-800 to-primary-900 text-white rounded-2xl p-8 md:p-12 lg:p-16 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full opacity-10 blur-3xl"></div>
              <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary-600 rounded-full opacity-20 blur-3xl"></div>
            </div>
            
            <div className="relative z-10 max-w-3xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Ready to Transform Your Data?</h2>
                <p className="text-lg text-primary-100 mb-10">
                  Schedule a free consultation with our data science experts to explore how
                  our services can drive innovation and growth for your business.
                </p>
                <Button 
                  to="/contact" 
                  variant="primary"
                  size="lg"
                  className="bg-white text-primary-700 hover:bg-primary-50"
                >
                  <span className="flex items-center gap-2 text-black">Schedule a Consultation</span>
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
