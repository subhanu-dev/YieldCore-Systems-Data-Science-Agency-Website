import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import Button from '../components/Button';

const About = () => {
  // Team members data
  const teamMembers = [
    {
      name: "Dr. Sarah Johnson",
      role: "Founder & CEO",
      image: "https://randomuser.me/api/portraits/women/23.jpg",
      bio: "Ph.D. in Machine Learning with 15+ years experience pioneering data solutions for Fortune 500 companies.",
      socialLinks: { linkedin: "#", twitter: "#" }
    },
    {
      name: "David Chen",
      role: "Chief Data Scientist",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      bio: "Former Head of AI Research at Google with expertise in developing scalable machine learning algorithms.",
      socialLinks: { linkedin: "#", twitter: "#" }
    },
    {
      name: "Aisha Patel",
      role: "VP of Engineering",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      bio: "Expert in big data architecture with previous experience leading engineering teams at Amazon.",
      socialLinks: { linkedin: "#", twitter: "#" }
    },
    {
      name: "Michael Rodriguez",
      role: "Head of Client Solutions",
      image: "https://randomuser.me/api/portraits/men/57.jpg",
      bio: "Business strategist specializing in translating data insights into actionable business strategies.",
      socialLinks: { linkedin: "#", twitter: "#" }
    },
    {
      name: "Emma Wilson",
      role: "Lead ML Engineer",
      image: "https://randomuser.me/api/portraits/women/17.jpg",
      bio: "Specializes in natural language processing and computer vision applications for enterprise.",
      socialLinks: { linkedin: "#", twitter: "#" }
    },
    {
      name: "James Park",
      role: "Head of Business Development",
      image: "https://randomuser.me/api/portraits/men/81.jpg",
      bio: "Expert at building strategic partnerships and driving growth in the data science industry.",
      socialLinks: { linkedin: "#", twitter: "#" }
    }
  ];
  
  // Timeline data
  const timeline = [
    {
      year: "2015",
      title: "Company Founded",
      description: "Neurolytix was founded with a mission to make advanced data science accessible to businesses of all sizes."
    },
    {
      year: "2017",
      title: "Series A Funding",
      description: "Secured $8M in Series A funding to expand our team and develop our core machine learning platform."
    },
    {
      year: "2019",
      title: "Enterprise Platform Launch",
      description: "Released our enterprise-ready AI platform, enabling scalable deployment of machine learning models."
    },
    {
      year: "2021",
      title: "Global Expansion",
      description: "Opened offices in London and Singapore, expanding our services to clients worldwide."
    },
    {
      year: "2023",
      title: "Industry Recognition",
      description: "Named as a leader in Gartner's Magic Quadrant for Data Science and Machine Learning Platforms."
    }
  ];
  
  // Values data
  const values = [
    {
      title: "Innovation",
      description: "We constantly push the boundaries of what's possible with data science and AI.",
      icon: "💡",
      color: "from-blue-500 to-cyan-400",
    },
    {
      title: "Excellence",
      description: "We hold ourselves to the highest standards in everything we do.",
      icon: "🌟",
      color: "from-purple-500 to-indigo-500",
    },
    {
      title: "Integrity",
      description: "We believe in transparent, ethical approaches to data and AI.",
      icon: "🛡️",
      color: "from-emerald-500 to-green-500",
    },
    {
      title: "Collaboration",
      description: "We work together with our clients to achieve transformative results.",
      icon: "🤝",
      color: "from-amber-500 to-yellow-500",
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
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
            <h1 className="mb-6 font-bold text-white leading-tight">About Neurolytix</h1>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              We're a team of data scientists, engineers, and strategists passionate about solving
              complex business problems through the power of AI and data science.
            </p>
          </motion.div>
        </div>
      </section>
      
      {/* Mission & Vision Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img 
                src="https://dummyimage.com/600x500/083675/ffffff&text=Our+Mission" 
                alt="Our Mission" 
                className="w-full h-auto rounded-xl shadow-xl"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-lg text-secondary-600 mb-6">
                At Neurolytix, our mission is to democratize the power of advanced data science and AI, 
                making these transformative technologies accessible to businesses of all sizes.
              </p>
              <p className="text-lg text-secondary-600 mb-8">
                We believe that data, when properly harnessed, can solve some of the most complex business 
                challenges and create opportunities that were previously unimaginable.
              </p>
              
              <h2 className="text-3xl font-bold mb-6">Our Vision</h2>
              <p className="text-lg text-secondary-600">
                We envision a future where data-driven decision making is seamlessly integrated into every 
                aspect of business operations, empowering organizations to achieve unprecedented levels of 
                efficiency, innovation, and growth.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-title">Our Core Values</h2>
              <p className="section-subtitle">
                These principles guide everything we do, from how we build our products to how we interact with our clients.
              </p>
            </motion.div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div 
                key={value.title}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className={`inline-flex items-center justify-center w-14 h-14 text-2xl rounded-lg mb-6 bg-gradient-to-r ${value.color}`}>
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3">{value.title}</h3>
                <p className="text-secondary-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Team Section */}
      <section className="py-20 bg-white" id="team">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-title">Meet Our Leadership Team</h2>
              <p className="section-subtitle">
                A diverse group of experts dedicated to advancing the field of data science and delivering exceptional results for our clients.
              </p>
            </motion.div>
          </div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {teamMembers.map((member, index) => (
              <motion.div 
                key={member.name} 
                className="group"
                variants={itemVariants}
              >
                <div className="bg-white rounded-xl overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                      <div className="p-6 w-full">
                        <p className="text-white mb-4">{member.bio}</p>
                        <div className="flex space-x-3">
                          <a href={member.socialLinks.linkedin} className="bg-white p-2 rounded-full">
                            <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z"/>
                            </svg>
                          </a>
                          <a href={member.socialLinks.twitter} className="bg-white p-2 rounded-full">
                            <svg className="w-5 h-5 text-primary-600" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                    <p className="text-primary-600">{member.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      
      {/* Timeline Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-title">Our Journey</h2>
              <p className="section-subtitle">
                From a small startup to an industry leader, our growth story reflects our commitment to innovation and excellence.
              </p>
            </motion.div>
          </div>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary-100"></div>
            
            {/* Timeline items */}
            {timeline.map((item, index) => (
              <motion.div 
                key={item.year}
                className={`flex items-center mb-16 last:mb-0 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                {/* Item content */}
                <div className={`md:w-5/12 ${index % 2 === 0 ? 'md:text-right md:pr-16' : 'md:text-left md:pl-16'}`}>
                  <div className="bg-white p-6 rounded-xl shadow-lg">
                    <span className="text-primary-600 font-bold text-lg mb-2 block">{item.year}</span>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-secondary-600">{item.description}</p>
                  </div>
                </div>
                
                {/* Center marker */}
                <div className="hidden md:flex w-2/12 justify-center">
                  <div className="bg-primary-600 w-10 h-10 rounded-full flex items-center justify-center text-white text-lg shadow-lg">
                    <span className="font-bold">{item.year.slice(-2)}</span>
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
          <div className="bg-gradient-to-br from-primary-800 to-primary-900 text-white rounded-2xl overflow-hidden relative">
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-0 right-0 w-1/2 h-full bg-white opacity-5">
                <svg viewBox="0 0 100 100" className="absolute h-full w-full" preserveAspectRatio="none">
                  <polygon points="0,0 100,0 100,100" fill="currentColor"/>
                </svg>
              </div>
              <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary-600 rounded-full opacity-20 blur-3xl transform -translate-y-1/2"></div>
            </div>
            
            <div className="relative z-10 py-16 px-8 md:px-16 lg:px-24 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="md:w-7/12">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Join Our Growing Team</h2>
                  <p className="text-lg text-primary-100">
                    We're always looking for talented individuals who are passionate about data science and AI.
                    Check out our current openings and become part of our journey.
                  </p>
                </motion.div>
              </div>
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="md:w-5/12 flex justify-end"
              >
                <Button 
                  to="/careers" 
                  variant="primary"
                  size="lg"
                  className="bg-white text-primary-700 hover:bg-primary-50 group"
                >
                  View Open Positions
                  <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
