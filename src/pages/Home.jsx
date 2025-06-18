import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import ServiceCard from '../components/ServiceCard';
import Testimonial from '../components/Testimonial';
import BlogCard from '../components/BlogCard';
import { FiChevronRight } from 'react-icons/fi';

const Home = () => {
  // Animation variants for staggered animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      }
    }
  };

  // Sample client logos
  const clientLogos = [
    { name: 'Microsoft', image: 'https://dummyimage.com/150x50/0078d4/ffffff&text=Microsoft' },
    { name: 'Google', image: 'https://dummyimage.com/150x50/4285f4/ffffff&text=Google' },
    { name: 'Amazon', image: 'https://dummyimage.com/150x50/ff9900/ffffff&text=Amazon' },
    { name: 'IBM', image: 'https://dummyimage.com/150x50/1261fe/ffffff&text=IBM' },
    { name: 'Oracle', image: 'https://dummyimage.com/150x50/ff0000/ffffff&text=Oracle' },
    { name: 'Salesforce', image: 'https://dummyimage.com/150x50/00a1e0/ffffff&text=Salesforce' },
  ];

  // Service cards data
  const services = [
    {
      id: 1,
      title: 'Data Strategy & Consulting',
      description: 'Build comprehensive data roadmaps aligned with your business objectives.',
      icon: '📊',
    },
    {
      id: 2,
      title: 'Machine Learning Models',
      description: 'Develop custom AI solutions trained on your specific business data.',
      icon: '🤖',
    },
    {
      id: 3,
      title: 'Business Intelligence',
      description: 'Transform raw data into actionable insights through interactive dashboards.',
      icon: '📈',
    },
    {
      id: 4,
      title: 'Big Data Solutions',
      description: 'Harness the power of large-scale data processing and analytics.',
      icon: '🔍',
    },
  ];

  // Testimonials data
  const testimonials = [
    {
      id: 1,
      quote: "Neurolytix transformed our business decision-making process. Their predictive models have increased our revenue by 27% in just 6 months.",
      author: "Sarah Johnson",
      title: "CTO, TechCorp Inc.",
      image: "https://i.pravatar.cc/150?img=1"
    },
    {
      id: 2,
      quote: "The BI dashboards they developed give us unprecedented visibility into our operations. We can now identify opportunities and issues in real-time.",
      author: "Michael Chen",
      title: "COO, LogisticsPlus",
      image: "https://i.pravatar.cc/150?img=2"
    },
    {
      id: 3,
      quote: "Working with Neurolytix has been a game-changer. Their expertise in AI and predictive analytics helped us stay ahead of market trends.",
      author: "Aisha Patel",
      title: "CEO, RetailNova",
      image: "https://i.pravatar.cc/150?img=3"
    }
  ];

  // Recent blog posts
  const blogPosts = [
    {
      id: 1,
      title: 'How AI is Revolutionizing Financial Forecasting',
      excerpt: 'Discover how machine learning models are providing unprecedented accuracy in financial predictions and market analysis.',
      category: 'Artificial Intelligence',
      date: '2023-11-15',
      image: 'https://via.placeholder.com/600x400?text=AI+Finance',
      slug: 'ai-financial-forecasting'
    },
    {
      id: 2,
      title: 'The Power of Real-time Analytics in E-commerce',
      excerpt: 'Real-time data processing enables e-commerce businesses to personalize customer experiences and optimize operations instantly.',
      category: 'Big Data',
      date: '2023-11-08',
      image: 'https://via.placeholder.com/600x400?text=Ecommerce+Analytics',
      slug: 'real-time-ecommerce-analytics'
    },
    {
      id: 3,
      title: 'Building Scalable Data Pipelines: Best Practices',
      excerpt: 'Learn proven approaches to designing data infrastructure that grows with your business needs.',
      category: 'Data Engineering',
      date: '2023-11-01',
      image: 'https://via.placeholder.com/600x400?text=Data+Pipelines',
      slug: 'scalable-data-pipelines'
    }
  ];

  // Animated text for hero section
  const [heroTextIndex, setHeroTextIndex] = useState(0);
  const heroTexts = [
    'Predictive Analytics',
    'Machine Learning',
    'Data Visualization',
    'Business Intelligence'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroTextIndex((prev) => (prev + 1) % heroTexts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-900 to-primary-700 text-white">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row items-center">
            <motion.div 
              className="lg:w-1/2 mb-12 lg:mb-0"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="mb-6 font-bold text-white leading-tight">
                Transform Your Business with Advanced <br />
                <span className="text-primary-200 relative inline-block h-[1.2em]">
                  <span className="absolute opacity-0 animate-[fadeInOut_9s_infinite_0s] inline-block w-full h-full">
                    {heroTexts[0]}
                  </span>
                  <span className="absolute opacity-0 animate-[fadeInOut_9s_infinite_3s] inline-block w-full h-full">
                    {heroTexts[1]}
                  </span>
                  <span className="absolute opacity-0 animate-[fadeInOut_9s_infinite_6s] inline-block w-full h-full">
                    {heroTexts[2]}
                  </span>
                </span>
              </h1>
              <p className="text-xl text-primary-100 mb-8 max-w-lg">
                We build cutting-edge data science solutions that help enterprises extract valuable insights and drive strategic decisions.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button 
                  to="/services" 
                  variant="primary"
                  size="lg"
                  className="bg-white text-primary-700 hover:bg-primary-50"
                >
                  Explore Our Services
                </Button>
                <Button 
                  to="/contact"
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white/10"
                >
                  Schedule a Consultation
                </Button>
              </div>
            </motion.div>
            
            <motion.div 
              className="lg:w-1/2"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <img 
                src="https://dummyimage.com/600x450/083675/ffffff&text=Data+Visualization" 
                alt="Data visualization and analytics" 
                className="rounded-lg shadow-xl object-cover animate-float"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Client Logos */}
      <section className="py-12 bg-gray-50">
        <div className="container-custom">
          <h3 className="text-center text-secondary-600 mb-10">Trusted by leading companies worldwide</h3>
          <div className="flex flex-wrap justify-center items-center gap-10 sm:gap-16">
            {clientLogos.map((client, index) => (
              <motion.img 
                key={client.name}
                src={client.image} 
                alt={client.name} 
                className="h-8 sm:h-10 w-auto grayscale hover:grayscale-0 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section bg-white" id="services">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Our Services</h2>
            <p className="section-subtitle">
              We deliver end-to-end data science solutions to help organizations 
              unlock the full potential of their data.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {services.map((service, index) => (
              <ServiceCard 
                key={service.id} 
                service={service} 
                index={index} 
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button to="/services" variant="outline">
              View All Services <FiChevronRight className="ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-800 text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              Ready to unleash the power of your data?
            </h2>
            <p className="text-lg text-primary-100 mb-10">
              Get in touch with our team of data scientists and AI experts to discover how we can help your business grow.
            </p>
            <Button 
              to="/contact" 
              variant="primary"
              size="lg"
              className="bg-white text-primary-700 hover:bg-primary-50"
            >
              Start Your Data Journey
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section bg-gray-50" id="testimonials">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Client Success Stories</h2>
            <p className="section-subtitle">
              Hear from our clients about how our data science solutions have transformed their businesses.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
            {testimonials.map((testimonial, index) => (
              <Testimonial 
                key={testimonial.id} 
                testimonial={testimonial} 
                index={index} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="section bg-white" id="blog">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Latest Insights</h2>
            <p className="section-subtitle">
              Stay informed with our latest articles on data science, AI, and analytics.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {blogPosts.map((post, index) => (
              <BlogCard 
                key={post.id} 
                post={post} 
                index={index} 
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button to="/blog" variant="outline">
              View All Articles <FiChevronRight className="ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="section bg-gray-50">
        <div className="container-custom">
          <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 lg:p-16">
            <div className="flex flex-col lg:flex-row items-center justify-between">
              <div className="lg:w-2/3 mb-8 lg:mb-0">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  Transform your business with data-driven insights
                </h3>
                <p className="text-lg text-secondary-600">
                  Schedule a free consultation with our data science experts to explore how we can help you achieve your business goals.
                </p>
              </div>
              <Button 
                to="/contact" 
                variant="primary"
                size="lg"
              >
                Contact Us Today
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
