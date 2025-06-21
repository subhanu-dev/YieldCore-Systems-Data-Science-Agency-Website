import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiUsers, FiTarget, FiAward, FiTrendingUp, FiHeart } from 'react-icons/fi';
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
import TechStack from '../components/TechStack.jsx';

const About = () => {
  const { registerParallaxElements } = useAnimations();
  const parallaxRefs = useRef([]);
  const contentRef = useRef(null);
  
  // For parallax scrolling effect
  const { scrollYProgress } = useScroll({
    target: contentRef,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [0, -150]);
  
  useEffect(() => {
    const validElements = parallaxRefs.current.filter(el => el !== null);
    if (validElements.length > 0) {
      const cleanup = registerParallaxElements('about-parallax', validElements);
      return cleanup;
    }
  }, [registerParallaxElements]);

  // Company values data
  const values = [
    {
      icon: <FiHeart />,
      title: 'Client Focus',
      description: "We prioritize our clients' needs and success above all else, forming lasting partnerships."
    },
    {
      icon: <FiTarget />,
      title: 'Excellence',
      description: 'We strive for excellence in all our work, pushing boundaries to exceed expectations.'
    },
    {
      icon: <FiUsers />,
      title: 'Collaboration',
      description: 'We believe in the power of teamwork and open communication with our clients and partners.'
    },
    {
      icon: <FiAward />,
      title: 'Integrity',
      description: 'We uphold the highest ethical standards in all our business practices and relationships.'
    },
    {
      icon: <FiTrendingUp />,
      title: 'Innovation',
      description: 'We continuously evolve our approaches and technologies to stay at the cutting edge.'
    }
  ];
  
  // Team member data
  const team = [
    {
      name: 'Alex Johnson',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8OHx8YnVzaW5lc3MlMjBwb3J0cmFpdHxlbnwwfHwwfHw%3D&auto=format&fit=crop&w=400&q=60',
      bio: 'Former senior data scientist at Google, Alex founded DS Agency to help businesses leverage the power of data science.'
    },
    {
      name: 'Mia Rodriguez',
      role: 'Chief Data Officer',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8NXx8YnVzaW5lc3MlMjBwb3J0cmFpdHxlbnwwfHwwfHw%3D&auto=format&fit=crop&w=400&q=60',
      bio: 'With a PhD in Computer Science from MIT, Mia oversees our data science operations and research initiatives.'
    },
    {
      name: 'David Park',
      role: 'Head of AI Development',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTh8fGJ1c2luZXNzJTIwcG9ydHJhaXR8ZW58MHx8MHx8&auto=format&fit=crop&w=400&q=60',
      bio: 'David leads our AI research and development, specializing in machine learning algorithms and neural networks.'
    },
    {
      name: 'Sarah Chen',
      role: 'VP of Client Success',
      image: 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MjB8fGJ1c2luZXNzJTIwcG9ydHJhaXR8ZW58MHx8MHx8&auto=format&fit=crop&w=400&q=60',
      bio: 'Sarah ensures our clients achieve their business objectives through our data science implementations.'
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <AnimatedSection 
        id="about-hero" 
        className="pt-32 pb-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white"
        enableParticles
        enableGrid
        enableBlobs
      >
        {(itemVariants) => (
          <div className="container-custom">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
              <div className="lg:w-1/2">
                <AnimatedBadge 
                  text="About Our Company" 
                  variants={itemVariants}
                />
                
                <AnimatedGradientText
                  text="Pioneering the Future of Data Science"
                  className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
                  variants={itemVariants}
                />
                
                <AnimatedItem 
                  className="text-xl text-gray-300 max-w-lg mb-8"
                  variants={itemVariants}
                  ref={el => parallaxRefs.current[0] = el}
                  data-speed="0.03"
                >
                  We're a team of passionate data scientists, engineers, and analysts committed to solving complex business challenges through innovative data solutions.
                </AnimatedItem>
                
                <AnimatedItem variants={itemVariants} className="flex flex-wrap gap-4">
                  <AnimatedButton 
                    id="about-contact" 
                    magnetic 
                    animateArrow 
                    spotlight
                  >
                    <Button 
                      to="/contact" 
                      variant="primary" 
                      className="bg-[#1ee8a1] text-black hover:bg-opacity-90"
                    >
                      Get in Touch
                    </Button>
                  </AnimatedButton>
                  
                  <AnimatedButton id="about-team">
                    <Button 
                      to="#team" 
                      variant="outline" 
                      className="border-white text-white hover:bg-white hover:bg-opacity-10"
                    >
                      Meet Our Team
                    </Button>
                  </AnimatedButton>
                </AnimatedItem>
              </div>
              
              {/* About Hero Image */}
              <AnimatedItem 
                className="lg:w-1/2 relative"
                variants={itemVariants}
              >
                <div className="relative w-full aspect-[4/3]">
                  <motion.div 
                    className="w-full h-full rounded-lg overflow-hidden shadow-xl"
                    animate={{ y: [0, -10, 0] }} 
                    transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                  >
                    {/* Main image */}
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black opacity-40 z-10 mix-blend-multiply"></div>
                    <img 
                      src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80" 
                      alt="Data Science Team" 
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Overlay with animated gradient border */}
                    <div className="absolute inset-0 rounded-lg z-20">
                      <div className="absolute inset-0 rounded-lg overflow-hidden">
                        <div className="absolute inset-[2px] rounded-md bg-gray-900 z-10 opacity-0"></div>
                        <div className="absolute -inset-[10px] bg-gradient-to-r from-[#1ee8a1] to-blue-500 animate-spin-slow opacity-70 blur-sm"></div>
                      </div>
                    </div>
                  </motion.div>
                  
                  {/* Floating stats card */}
                  <motion.div 
                    className="absolute -bottom-6 -right-6 bg-black bg-opacity-80 backdrop-blur-sm rounded-lg p-4 border border-gray-800 shadow-xl"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                  >
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-[#1ee8a1] counter-anim">10+</div>
                        <div className="text-xs text-gray-400">Years</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-[#1ee8a1] counter-anim">50+</div>
                        <div className="text-xs text-gray-400">Experts</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-[#1ee8a1] counter-anim">200+</div>
                        <div className="text-xs text-gray-400">Projects</div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </AnimatedItem>
            </div>
          </div>
        )}
      </AnimatedSection>

      {/* Our Story Section */}
      <AnimatedSection 
        id="our-story" 
        className="py-20 bg-white"
      >
        {(itemVariants) => (
          <div className="container-custom">
            <div className="max-w-4xl mx-auto">
              <AnimatedBadge 
                text="Our Story" 
                variants={itemVariants}
                className="mx-auto text-center"
              />
              
              <AnimatedHeading
                text="From Startup to Industry Leader"
                variants={itemVariants}
                className="text-center mb-8"
              />
              
              <AnimatedItem 
                variants={itemVariants}
                className="prose prose-lg max-w-none"
                ref={el => parallaxRefs.current[1] = el}
                data-speed="0.02"
              >
                <p>
                  Founded in 2013, DS Agency began as a small team of data scientists with a vision to make advanced analytics accessible to businesses of all sizes. Our founders recognized that while large corporations had been leveraging data science for years, smaller organizations were often left behind due to resource constraints.
                </p>
                
                <p>
                  Over the past decade, we've grown from a team of 5 to over 50 data specialists, serving clients across multiple industries and continents. Our commitment to innovation and excellence has established us as a trusted partner for businesses seeking to harness the power of their data.
                </p>
                
                <p>
                  Today, we combine cutting-edge technologies with deep industry expertise to deliver customized solutions that drive measurable business outcomes. Our approach is collaborative, transparent, and focused on long-term partnerships rather than one-time projects.
                </p>
              </AnimatedItem>
              
              {/* Timeline */}
              <AnimatedItem variants={itemVariants} className="mt-16 relative">
                {/* Timeline line */}
                <motion.div 
                  className="absolute left-0 md:left-1/2 top-0 h-full w-1 bg-gray-200 transform md:-translate-x-1/2"
                  initial={{ height: 0 }}
                  whileInView={{ height: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5 }}
                ></motion.div>
                
                {/* Timeline events */}
                {[
                  {
                    year: "2013",
                    title: "Company Founded",
                    description: "DS Agency launched with a team of 5 data scientists"
                  },
                  {
                    year: "2015",
                    title: "First Major Client",
                    description: "Partnered with a Fortune 500 retail company"
                  },
                  {
                    year: "2018",
                    title: "International Expansion",
                    description: "Opened offices in London and Singapore"
                  },
                  {
                    year: "2020",
                    title: "AI Division Launch",
                    description: "Established dedicated AI research and development team"
                  },
                  {
                    year: "2023",
                    title: "Industry Recognition",
                    description: "Named Top Data Science Consultancy by Tech Innovators"
                  }
                ].map((event, index) => (
                  <motion.div 
                    key={index}
                    className={`flex flex-col md:flex-row items-center relative mb-12 last:mb-0 ${
                      index % 2 !== 0 ? 'md:flex-row-reverse' : ''
                    }`}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                  >
                    {/* Year bubble */}
                    <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-10 h-10 rounded-full bg-[#1ee8a1] text-black flex items-center justify-center text-sm font-bold z-10">
                      <motion.div 
                        animate={{ 
                          boxShadow: [
                            "0 0 0 0 rgba(30, 232, 161, 0.7)",
                            "0 0 0 10px rgba(30, 232, 161, 0)",
                            "0 0 0 0 rgba(30, 232, 161, 0)"
                          ] 
                        }}
                        transition={{ 
                          repeat: Infinity,
                          duration: 2
                        }}
                        className="w-full h-full rounded-full flex items-center justify-center"
                      >
                        {event.year.substring(2)}
                      </motion.div>
                    </div>
                    
                    {/* Content */}
                    <div 
                      className={`w-full md:w-[calc(50%-2rem)] p-4 bg-gray-50 rounded-lg shadow-md border border-gray-100 mt-8 md:mt-0 ${
                        index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'
                      }`}
                    >
                      <div className="text-xl font-bold text-gray-900 mb-1">{event.title}</div>
                      <div className="text-sm text-[#1ee8a1] font-medium mb-2">{event.year}</div>
                      <p className="text-gray-600">{event.description}</p>
                    </div>
                    
                    <div className="hidden md:block w-[calc(50%-2rem)]"></div>
                  </motion.div>
                ))}
              </AnimatedItem>
            </div>
          </div>
        )}
      </AnimatedSection>

      {/* Our Values Section */}
      <AnimatedSection 
        id="our-values" 
        className="py-20 bg-gray-50"
        enableDataFlow
      >
        {(itemVariants) => (
          <div className="container-custom" ref={contentRef}>
            <div className="text-center mb-16">
              <AnimatedBadge 
                text="Our Values" 
                variants={itemVariants}
                className="mx-auto"
              />
              
              <AnimatedHeading
                text="The Principles That Guide Us"
                variants={itemVariants}
                className="text-center"
              />
              
              <AnimatedItem 
                variants={itemVariants}
                className="max-w-2xl mx-auto text-lg text-gray-600"
              >
                Our core values define who we are and how we work. They're at the heart of every decision we make and every solution we deliver.
              </AnimatedItem>
            </div>
            
            {/* Values grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <AnimatedCard
                  key={index}
                  variants={itemVariants}
                  transition={{ delay: index * 0.1 }}
                >
                  <AnimatedIcon 
                    icon={value.icon} 
                    className="text-[#1ee8a1]" 
                    variants={itemVariants}
                  />
                  
                  <h3 className="text-xl font-bold mb-3 group-hover:text-[#1ee8a1] transition-colors">
                    {value.title}
                  </h3>
                  
                  <p className="text-gray-600">
                    {value.description}
                  </p>
                </AnimatedCard>
              ))}
            </div>
            
            {/* Animated blob element */}
            <motion.div 
              className="absolute bottom-0 right-0 w-96 h-96 bg-[#1ee8a1] rounded-full mix-blend-multiply opacity-10 animate-morph blur-3xl"
              style={{ y }}
            ></motion.div>
          </div>
        )}
      </AnimatedSection>

      {/* Tech Stack Section */}
      <AnimatedSection
        id="tech-stack"
        className="py-20 bg-white"
      >
        {(itemVariants) => (
          <div className="container-custom">
            <div className="text-center mb-16">
              <AnimatedBadge 
                text="Our Technology Stack" 
                variants={itemVariants}
                className="mx-auto"
              />
              
              <AnimatedHeading
                text="Tools We Use"
                variants={itemVariants}
                className="text-center"
              />
              
              <AnimatedItem 
                variants={itemVariants}
                className="max-w-2xl mx-auto text-lg text-gray-600"
              >
                We leverage cutting-edge technologies and frameworks to deliver powerful, scalable solutions.
              </AnimatedItem>
            </div>
            
            {/* Tech stack grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <TechStack />
            </div>
          </div>
        )}
      </AnimatedSection>

      {/* Team Section */}
      <AnimatedSection 
        id="team" 
        className="py-20 bg-gray-50"
      >
        {(itemVariants) => (
          <div className="container-custom">
            <div className="text-center mb-16">
              <AnimatedBadge 
                text="Our Team" 
                variants={itemVariants}
                className="mx-auto"
              />
              
              <AnimatedHeading
                text="Meet the Experts Behind Our Success"
                variants={itemVariants}
                className="text-center"
              />
              
              <AnimatedItem 
                variants={itemVariants}
                className="max-w-2xl mx-auto text-lg text-gray-600"
              >
                Our talented team combines deep technical expertise with industry knowledge to deliver exceptional results for our clients.
              </AnimatedItem>
            </div>
            
            {/* Team grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <AnimatedItem
                  key={index}
                  variants={itemVariants}
                  className="bg-white rounded-xl shadow-lg overflow-hidden group"
                  whileHover={{ y: -10 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {/* Image with overlay */}
                  <div className="relative overflow-hidden">
                    <div className="aspect-[3/4]">
                      <img 
                        src={member.image} 
                        alt={member.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-80 transition-opacity flex items-end p-4">
                      <p className="text-white text-sm opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                        {member.bio}
                      </p>
                    </div>
                    
                    {/* Animated border */}
                    <motion.div
                      className="absolute inset-0 border-2 border-transparent group-hover:border-[#1ee8a1] opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-xl pointer-events-none"
                      animate={{ 
                        boxShadow: [
                          "0 0 0 0 rgba(30, 232, 161, 0)",
                          "0 0 0 4px rgba(30, 232, 161, 0.2)",
                          "0 0 0 0 rgba(30, 232, 161, 0)"
                        ] 
                      }}
                      transition={{ 
                        repeat: Infinity,
                        duration: 2
                      }}
                    ></motion.div>
                  </div>
                  
                  {/* Info */}
                  <div className="p-4">
                    <h3 className="text-lg font-bold group-hover:text-[#1ee8a1] transition-colors">{member.name}</h3>
                    <p className="text-[#1ee8a1] text-sm">{member.role}</p>
                  </div>
                </AnimatedItem>
              ))}
            </div>
            
            {/* Join us CTA */}
            <AnimatedItem
              variants={itemVariants}
              className="mt-16 text-center"
            >
              <p className="text-lg mb-6">
                Interested in joining our team of data experts?
              </p>
              
              <AnimatedButton id="about-careers" magnetic animateArrow>
                <Button 
                  to="/careers" 
                  variant="primary" 
                  className="bg-[#1ee8a1] text-black hover:bg-opacity-90"
                >
                  View Open Positions
                </Button>
              </AnimatedButton>
            </AnimatedItem>
          </div>
        )}
      </AnimatedSection>
    </>
  );
};

export default About;
