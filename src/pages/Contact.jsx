import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FiMapPin, FiPhone, FiMail, FiCheckCircle,
  FiClock, FiUser, FiMessageSquare
} from 'react-icons/fi';
import AnimatedSection, { 
  AnimatedBadge, 
  AnimatedHeading, 
  AnimatedGradientText,
  AnimatedItem
} from '../components/AnimatedSection';
import AnimatedButton from '../components/AnimatedButton';
import { useAnimations } from '../context/AnimationsContext';

const Contact = () => {
  const { registerParticleContainer, registerParallaxElements } = useAnimations();
  const parallaxRefs = useRef([]);
  const particlesRef = useRef(null);
  const formRef = useRef(null);
  
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    submitted: false,
    error: null,
    loading: false
  });
  
  useEffect(() => {
    // Setup particle effect for form section
    let cleanupParticles;
    if (particlesRef.current) {
      cleanupParticles = registerParticleContainer('contact-particles', particlesRef.current, {
        count: 12,
        colorBase: '#1ee8a1',
        opacityMax: 0.4
      });
    }
    
    // Setup parallax elements
    const validElements = parallaxRefs.current.filter(el => el !== null);
    let cleanupParallax;
    if (validElements.length > 0) {
      cleanupParallax = registerParallaxElements('contact-parallax', validElements);
    }
    
    return () => {
      if (cleanupParticles) cleanupParticles();
      if (cleanupParallax) cleanupParallax();
    };
  }, [registerParticleContainer, registerParallaxElements]);
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setFormState(prev => ({ ...prev, loading: true }));
    
    // Simulate API call
    setTimeout(() => {
      setFormState(prev => ({ 
        ...prev, 
        submitted: true, 
        loading: false 
      }));
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormState({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
          submitted: false,
          error: null,
          loading: false
        });
      }, 3000);
    }, 1500);
  };
  
  // Contact info data
  const contactInfo = [
    {
      icon: <FiMapPin className="text-[#1ee8a1] text-xl" />,
      title: 'Our Location',
      details: [
        '123 Data Science Avenue',
        'Tech District, San Francisco, CA 94105',
        'United States'
      ]
    },
    {
      icon: <FiPhone className="text-[#1ee8a1] text-xl" />,
      title: 'Phone Numbers',
      details: [
        'Main: +1 (555) 123-4567',
        'Support: +1 (555) 765-4321',
        'Fax: +1 (555) 987-6543'
      ]
    },
    {
      icon: <FiMail className="text-[#1ee8a1] text-xl" />,
      title: 'Email Addresses',
      details: [
        'General: info@dsagency.com',
        'Support: support@dsagency.com',
        'Careers: careers@dsagency.com'
      ]
    },
    {
      icon: <FiClock className="text-[#1ee8a1] text-xl" />,
      title: 'Working Hours',
      details: [
        'Monday - Friday: 9:00 AM - 6:00 PM',
        'Saturday: 10:00 AM - 4:00 PM',
        'Sunday: Closed'
      ]
    }
  ];
  
  // Form input animation variants
  const inputVariants = {
    focus: { 
      scale: 1.02,
      boxShadow: '0 0 0 2px rgba(30, 232, 161, 0.3)',
      transition: { duration: 0.3 }
    },
    blur: { 
      scale: 1,
      boxShadow: '0 0 0 0px rgba(30, 232, 161, 0)',
      transition: { duration: 0.3 }
    }
  };

  return (
    <>
      {/* Hero Section */}
      <AnimatedSection 
        id="contact-hero"
        className="pt-32 pb-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white"
        enableParticles
        enableGrid
        enableBlobs
      >
        {(itemVariants) => (
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center">
              <AnimatedBadge 
                text="Get In Touch" 
                variants={itemVariants}
                className="mx-auto"
              />
              
              <AnimatedGradientText
                text="Contact Us"
                className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
                variants={itemVariants}
              />
              
              <AnimatedItem 
                variants={itemVariants}
                className="text-xl text-gray-300 mb-8"
                ref={el => parallaxRefs.current[0] = el}
                data-speed="0.03"
              >
                Have questions about our services? Looking to partner with us? Our team is ready to assist you with any inquiries or requests.
              </AnimatedItem>
              
              <AnimatedItem variants={itemVariants} className="flex justify-center gap-6 flex-wrap">
                <a 
                  href="tel:+15551234567" 
                  className="flex items-center gap-2 text-white hover:text-[#1ee8a1] transition-colors"
                >
                  <FiPhone />
                  <span>+1 (555) 123-4567</span>
                </a>
                
                <a 
                  href="mailto:info@dsagency.com" 
                  className="flex items-center gap-2 text-white hover:text-[#1ee8a1] transition-colors"
                >
                  <FiMail />
                  <span>info@dsagency.com</span>
                </a>
              </AnimatedItem>
            </div>
          </div>
        )}
      </AnimatedSection>

      {/* Contact Form & Info Section */}
      <AnimatedSection 
        id="contact-form"
        className="py-20 bg-white relative"
      >
        {(itemVariants) => (
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
              {/* Contact Info */}
              <div className="lg:col-span-1 order-2 lg:order-1">
                <AnimatedItem variants={itemVariants} className="mb-8">
                  <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                  <p className="text-gray-600">
                    Reach out to us through any of the following channels or use our contact form to send us a message.
                  </p>
                </AnimatedItem>
                
                {/* Contact Info Cards */}
                <div className="space-y-6">
                  {contactInfo.map((item, index) => (
                    <AnimatedItem 
                      key={index}
                      variants={itemVariants}
                      className="bg-gray-50 p-6 rounded-lg border border-gray-100 hover:border-[#1ee8a1] transition-all group"
                      whileHover={{ 
                        y: -5,
                        boxShadow: "0 15px 30px rgba(0,0,0,0.1)",
                      }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-[#1ee8a1] bg-opacity-10 flex items-center justify-center group-hover:bg-opacity-20 transition-all">
                          {item.icon}
                        </div>
                        <div>
                          <h3 className="text-lg font-bold mb-2 group-hover:text-[#1ee8a1] transition-colors">
                            {item.title}
                          </h3>
                          <ul className="space-y-1">
                            {item.details.map((detail, i) => (
                              <li key={i} className="text-gray-600">{detail}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </AnimatedItem>
                  ))}
                </div>
              </div>
              
              {/* Form */}
              <div className="lg:col-span-2 order-1 lg:order-2">
                <AnimatedItem 
                  variants={itemVariants}
                  className="bg-white p-8 rounded-xl shadow-xl border border-gray-100 relative overflow-hidden"
                >
                  {/* Background effects */}
                  <div ref={particlesRef} className="absolute inset-0 particles-container"></div>
                  <div className="absolute inset-0 bg-white opacity-95"></div>
                  
                  {/* Form content */}
                  <div className="relative z-10">
                    <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
                    
                    {formState.submitted ? (
                      <motion.div 
                        className="bg-green-50 border border-green-200 text-green-700 rounded-lg p-6 text-center"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        <FiCheckCircle className="mx-auto text-green-500 text-4xl mb-4" />
                        <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                        <p>Thank you for contacting us. We'll get back to you shortly.</p>
                      </motion.div>
                    ) : (
                      <form ref={formRef} onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                          <div>
                            <label className="block mb-2 text-sm font-medium text-gray-700">Your Name</label>
                            <motion.div 
                              className="relative"
                              initial="blur"
                              whileFocus="focus"
                              animate={formState.name ? "focus" : "blur"}
                            >
                              <motion.span 
                                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                                variants={{
                                  focus: { opacity: 1 },
                                  blur: { opacity: formState.name ? 1 : 0 }
                                }}
                              >
                                <FiUser />
                              </motion.span>
                              <motion.input
                                type="text"
                                name="name"
                                value={formState.name}
                                onChange={handleInputChange}
                                required
                                className={`w-full px-${formState.name ? '10' : '4'} py-3 border border-gray-200 rounded-lg focus:border-[#1ee8a1] focus:outline-none transition-all`}
                                placeholder="John Doe"
                                variants={inputVariants}
                              />
                            </motion.div>
                          </div>
                          
                          <div>
                            <label className="block mb-2 text-sm font-medium text-gray-700">Your Email</label>
                            <motion.input
                              type="email"
                              name="email"
                              value={formState.email}
                              onChange={handleInputChange}
                              required
                              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-[#1ee8a1] focus:outline-none"
                              placeholder="john@example.com"
                              variants={inputVariants}
                              whileFocus="focus"
                              initial="blur"
                              animate={formState.email ? "focus" : "blur"}
                            />
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                          <div>
                            <label className="block mb-2 text-sm font-medium text-gray-700">Phone Number (Optional)</label>
                            <motion.input
                              type="tel"
                              name="phone"
                              value={formState.phone}
                              onChange={handleInputChange}
                              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-[#1ee8a1] focus:outline-none"
                              placeholder="+1 (123) 456-7890"
                              variants={inputVariants}
                              whileFocus="focus"
                              initial="blur"
                              animate={formState.phone ? "focus" : "blur"}
                            />
                          </div>
                          
                          <div>
                            <label className="block mb-2 text-sm font-medium text-gray-700">Subject</label>
                            <motion.input
                              type="text"
                              name="subject"
                              value={formState.subject}
                              onChange={handleInputChange}
                              required
                              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-[#1ee8a1] focus:outline-none"
                              placeholder="How can we help you?"
                              variants={inputVariants}
                              whileFocus="focus"
                              initial="blur"
                              animate={formState.subject ? "focus" : "blur"}
                            />
                          </div>
                        </div>
                        
                        <div className="mb-6">
                          <label className="block mb-2 text-sm font-medium text-gray-700">Your Message</label>
                          <motion.div 
                            className="relative"
                            initial="blur"
                            whileFocus="focus"
                            animate={formState.message ? "focus" : "blur"}
                          >
                            <motion.span 
                              className="absolute left-4 top-4 text-gray-400"
                              variants={{
                                focus: { opacity: 1 },
                                blur: { opacity: formState.message ? 1 : 0 }
                              }}
                            >
                              <FiMessageSquare />
                            </motion.span>
                            <motion.textarea
                              name="message"
                              value={formState.message}
                              onChange={handleInputChange}
                              required
                              rows={5}
                              className={`w-full px-${formState.message ? '10' : '4'} py-3 border border-gray-200 rounded-lg focus:border-[#1ee8a1] focus:outline-none resize-none transition-all`}
                              placeholder="Please describe how we can assist you..."
                              variants={inputVariants}
                            />
                          </motion.div>
                        </div>
                        
                        <AnimatedButton 
                          id="contact-submit" 
                          magnetic
                          spotlight
                        >
                          <button
                            type="submit"
                            className={`w-full px-6 py-3 text-white font-medium rounded-lg transition-all ${
                              formState.loading 
                                ? 'bg-gray-400 cursor-not-allowed' 
                                : 'bg-[#1ee8a1] hover:bg-opacity-90'
                            } btn-3d`}
                            disabled={formState.loading}
                          >
                            {formState.loading ? (
                              <span className="flex items-center justify-center gap-2">
                                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Sending...
                              </span>
                            ) : (
                              'Send Message'
                            )}
                          </button>
                        </AnimatedButton>
                      </form>
                    )}
                  </div>
                </AnimatedItem>
              </div>
            </div>
          </div>
        )}
      </AnimatedSection>

      {/* Map Section */}
      <AnimatedSection 
        id="map-section"
        className="py-20 bg-gray-50"
      >
        {(itemVariants) => (
          <div className="container-custom">
            <div className="text-center mb-12">
              <AnimatedBadge 
                text="Our Location" 
                variants={itemVariants}
                className="mx-auto"
              />
              
              <AnimatedHeading
                text="Visit Our Office"
                variants={itemVariants}
                className="text-center"
              />
            </div>
            
            <AnimatedItem 
              variants={itemVariants}
              className="relative rounded-xl overflow-hidden shadow-xl border border-gray-200 h-[400px]"
            >
              {/* Replace with your actual map embed */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d50470.09396252854!2d-122.43310998235582!3d37.77493664397641!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858081680d494d%3A0x5cfc0b2682d70607!2sDowntown%20San%20Francisco%2C%20San%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1688130602033!5m2!1sen!2sus"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen=""
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="DS Agency Office Location"
              ></iframe>
              
              {/* Office card overlay */}
              <motion.div 
                className="absolute top-6 right-6 bg-white p-6 rounded-lg shadow-lg max-w-sm pointer-events-auto"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.5 }}
                whileHover={{ y: -5, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" }}
              >
                <h3 className="text-lg font-bold flex items-center gap-2 mb-2">
                  <FiMapPin className="text-[#1ee8a1]" />
                  DS Agency Headquarters
                </h3>
                <p className="text-gray-600">
                  123 Data Science Avenue<br />
                  Tech District, San Francisco, CA 94105<br />
                  United States
                </p>
                <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-sm text-gray-500">Need directions?</span>
                  <a 
                    href="https://maps.google.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sm text-[#1ee8a1] font-medium hover:underline"
                  >
                    Get Directions
                  </a>
                </div>
              </motion.div>
            </AnimatedItem>
          </div>
        )}
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection 
        id="contact-cta"
        className="py-20 bg-gradient-to-br from-gray-900 to-black text-white"
        enableParticles
        particleOptions={{ count: 15 }}
      >
        {(itemVariants) => (
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center">
              <AnimatedGradientText
                text="Ready to Start Your Data Journey?"
                className="text-3xl md:text-4xl font-bold mb-6"
                variants={itemVariants}
              />
              
              <AnimatedItem 
                variants={itemVariants}
                className="text-lg text-gray-300 mb-8"
              >
                Our team is excited to collaborate with you on your next data science project. Let's transform your data into actionable insights together.
              </AnimatedItem>
              
              <AnimatedItem variants={itemVariants} className="flex flex-wrap justify-center gap-4">
                <AnimatedButton 
                  id="contact-schedule" 
                  magnetic 
                  animateArrow
                >
                  <a 
                    href="#contact-form" 
                    className="inline-flex items-center px-6 py-3 bg-[#1ee8a1] text-black rounded-lg font-medium hover:bg-opacity-90 btn-3d"
                  >
                    Contact Us Now
                  </a>
                </AnimatedButton>
                
                <AnimatedButton id="contact-phone">
                  <a 
                    href="tel:+15551234567" 
                    className="inline-flex items-center px-6 py-3 border border-white text-white rounded-lg font-medium hover:bg-white hover:bg-opacity-10"
                  >
                    <FiPhone className="mr-2" /> Call Us
                  </a>
                </AnimatedButton>
              </AnimatedItem>
            </div>
          </div>
        )}
      </AnimatedSection>
    </>
  );
};

export default Contact;
