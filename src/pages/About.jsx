import React from 'react';
import { motion } from 'framer-motion';
import { FaLightbulb, FaChartLine, FaUsers, FaRocket } from 'react-icons/fa';

const About = () => {
  // Team members data
  const teamMembers = [
    {
      id: 1,
      name: 'Dr. Emily Chen',
      role: 'Founder & CEO',
      bio: 'Former lead data scientist at Google with PhD in Computer Science from Stanford. Pioneer in enterprise AI solutions.',
      image: 'https://i.pravatar.cc/300?img=1'
    },
    {
      id: 2,
      name: 'Michael Rodriguez',
      role: 'CTO',
      bio: 'Machine learning expert with 15+ years experience developing predictive models for Fortune 500 companies.',
      image: 'https://i.pravatar.cc/300?img=2'
    },
    {
      id: 3,
      name: 'Sarah Johnson',
      role: 'Head of Data Science',
      bio: 'Specializes in natural language processing and computer vision with previous experience at Microsoft Research.',
      image: 'https://i.pravatar.cc/300?img=3'
    },
    {
      id: 4,
      name: 'David Kim',
      role: 'Lead Data Engineer',
      bio: 'Expert in big data architecture and cloud infrastructure. Former senior engineer at Amazon Web Services.',
      image: 'https://i.pravatar.cc/300?img=4'
    },
    {
      id: 5,
      name: 'Priya Patel',
      role: 'Director of Client Success',
      bio: 'MBA from Harvard with extensive experience helping enterprises implement data-driven strategies.',
      image: 'https://i.pravatar.cc/300?img=5'
    },
    {
      id: 6,
      name: 'James Wilson',
      role: 'Head of AI Research',
      bio: 'PhD in AI from MIT with multiple patents in reinforcement learning and autonomous systems.',
      image: 'https://i.pravatar.cc/300?img=6'
    }
  ];
  
  // Values data
  const values = [
    {
      id: 1,
      title: 'Innovation',
      description: 'We continuously explore and implement cutting-edge technologies to deliver solutions that keep our clients ahead of the curve.',
      icon: <FaLightbulb className="h-8 w-8" />
    },
    {
      id: 2,
      title: 'Excellence',
      description: 'We hold ourselves to the highest standards in everything we do, from code quality to client communication.',
      icon: <FaChartLine className="h-8 w-8" />
    },
    {
      id: 3,
      title: 'Collaboration',
      description: 'We believe the best solutions emerge from close partnership with our clients and cross-functional teamwork.',
      icon: <FaUsers className="h-8 w-8" />
    },
    {
      id: 4,
      title: 'Impact',
      description: 'We measure our success by the tangible value and transformation we create for the organizations we serve.',
      icon: <FaRocket className="h-8 w-8" />
    }
  ];

  // Timeline milestones
  const milestones = [
    {
      year: '2015',
      title: 'Company Founded',
      description: 'Neurolytix was established in San Francisco with a mission to make AI accessible to businesses of all sizes.'
    },
    {
      year: '2017',
      title: 'First Enterprise Client',
      description: 'Landed first major client in the healthcare sector, developing predictive models for patient outcomes.'
    },
    {
      year: '2019',
      title: 'Series A Funding',
      description: 'Secured $12M in Series A funding to expand team and develop proprietary machine learning platform.'
    },
    {
      year: '2020',
      title: 'Global Expansion',
      description: 'Opened offices in London and Singapore to serve growing international client base.'
    },
    {
      year: '2022',
      title: 'Launch of Neurolytix Cloud',
      description: 'Released our cloud-based data science platform enabling clients to build and deploy models with minimal coding.'
    },
    {
      year: '2023',
      title: 'Industry Recognition',
      description: 'Named in Gartner Magic Quadrant for Data Science Platforms as a "Visionary" provider.'
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-900 to-primary-700 text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="mb-6 font-bold text-white">About Neurolytix</h1>
            <p className="text-xl text-primary-100">
              We're a team of data scientists, engineers, and business strategists passionate about transforming how enterprises leverage data.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
              <p className="text-lg text-secondary-600 mb-6">
                To empower organizations to make better decisions through advanced data science and AI solutions that are accessible, actionable, and aligned with business objectives.
              </p>
              <h2 className="text-3xl md:text-4xl font-bold mt-12 mb-6">Our Vision</h2>
              <p className="text-lg text-secondary-600">
                A world where every business can harness the full potential of their data to drive innovation, efficiency, and growth in an ethical and sustainable way.
              </p>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <img 
                src="https://via.placeholder.com/600x700?text=Our+Team+at+Work" 
                alt="Neurolytix team at work" 
                className="rounded-lg shadow-xl w-full object-cover h-full max-h-[500px]"
              />
              <div className="absolute -bottom-10 -left-10 hidden md:block">
                <img 
                  src="https://via.placeholder.com/300x300?text=Data+Science" 
                  alt="Data science visualization" 
                  className="rounded-lg shadow-xl w-60 h-60 object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Values */}
      <section className="section bg-gray-50" id="values">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Our Core Values</h2>
            <p className="section-subtitle">
              These principles guide our work and define our culture.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {values.map((value, index) => (
              <motion.div
                key={value.id}
                className="bg-white p-8 rounded-lg shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="text-primary-600 mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-secondary-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section bg-white" id="team">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Meet Our Leadership Team</h2>
            <p className="section-subtitle">
              A diverse group of experts committed to pushing the boundaries of what's possible with data.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                className="group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="relative overflow-hidden rounded-lg mb-4">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <div className="p-6">
                      <p className="text-white text-sm line-clamp-3">{member.bio}</p>
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-semibold">{member.name}</h3>
                <p className="text-primary-600">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline / Achievements */}
      <section className="section bg-gray-50" id="journey">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Our Journey</h2>
            <p className="section-subtitle">
              Key milestones in our mission to revolutionize data science for enterprises.
            </p>
          </motion.div>

          <div className="relative mt-20">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary-200"></div>
            
            {/* Timeline items */}
            <div className="space-y-24">
              {milestones.map((milestone, index) => (
                <motion.div 
                  key={milestone.year} 
                  className="relative"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="flex items-center justify-center">
                    <div className={`w-8 h-8 rounded-full bg-primary-600 z-10 flex items-center justify-center text-white font-bold text-xs`}>
                      {index + 1}
                    </div>
                  </div>
                  
                  <div className={`absolute top-4 ${index % 2 === 0 ? 'left-1/2 pl-12' : 'right-1/2 pr-12 text-right'} w-1/2`}>
                    <div className="bg-white p-6 rounded-lg shadow-lg">
                      <span className="text-primary-600 font-bold">{milestone.year}</span>
                      <h3 className="text-xl font-semibold my-2">{milestone.title}</h3>
                      <p className="text-secondary-600">{milestone.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="bg-primary-800 rounded-xl shadow-lg p-8 md:p-12 lg:p-16 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Ready to join our mission?</h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              We're always looking for talented individuals passionate about data science and AI to join our team.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a 
                href="#careers" 
                className="btn bg-white text-primary-600 hover:bg-primary-50"
              >
                View Open Positions
              </a>
              <a 
                href="/contact" 
                className="btn border-white text-white hover:bg-white/10"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
