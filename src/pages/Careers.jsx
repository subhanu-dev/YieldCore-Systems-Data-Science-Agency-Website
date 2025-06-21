import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiFileText, FiBriefcase, FiUsers } from 'react-icons/fi';

const Careers = () => {
  // Job openings data
  const jobOpenings = [
    {
      id: "ds-001",
      title: "Senior Data Scientist",
      department: "Data Science",
      location: "San Francisco, CA (Hybrid)",
      type: "Full-time",
      description: "We're looking for an experienced Data Scientist to lead complex projects and develop cutting-edge machine learning solutions for our clients.",
      requirements: [
        "PhD or Master's in Data Science, Computer Science, or related field",
        "5+ years of industry experience in data science and machine learning",
        "Strong programming skills in Python and experience with ML frameworks",
        "Experience leading data science projects from concept to deployment"
      ]
    },
    {
      id: "eng-003",
      title: "Machine Learning Engineer",
      department: "Engineering",
      location: "Remote (US)",
      type: "Full-time",
      description: "Join our engineering team to build and deploy scalable machine learning systems that power our clients' most critical business operations.",
      requirements: [
        "Bachelor's or Master's in Computer Science or related field",
        "3+ years experience developing and deploying ML systems to production",
        "Strong programming skills in Python and familiarity with ML frameworks",
        "Experience with cloud platforms (AWS, GCP, or Azure)"
      ]
    },
    {
      id: "pm-002",
      title: "Technical Project Manager",
      department: "Product",
      location: "Boston, MA (On-site)",
      type: "Full-time",
      description: "We're seeking a Technical Project Manager to coordinate our data science and engineering teams, ensuring successful delivery of client projects.",
      requirements: [
        "Bachelor's degree in a technical field",
        "3+ years of project management experience in tech",
        "Understanding of data science and machine learning concepts",
        "Excellent communication and leadership skills"
      ]
    },
    {
      id: "mkt-001",
      title: "Data Marketing Specialist",
      department: "Marketing",
      location: "Remote (Worldwide)",
      type: "Full-time",
      description: "Help us tell compelling stories about our data science solutions and communicate complex technical concepts to business audiences.",
      requirements: [
        "Bachelor's degree in Marketing, Communications, or technical field",
        "2+ years of marketing experience in tech or analytics",
        "Excellent writing and content creation skills",
        "Understanding of data science and AI concepts"
      ]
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
          <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1500&q=80" className="absolute inset-0 w-full h-full object-cover opacity-20 z-0" alt="Team" />
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="mb-6 font-bold text-white leading-tight">Join Our Team</h1>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Build your career at the forefront of data science and AI innovation. We're looking for passionate individuals who want to make a difference.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Join Us Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-title">Why Join Yieldcore Systems?</h2>
              <p className="section-subtitle">
                Work with a team of industry experts on challenging problems at the cutting edge of AI and data science.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              {
                icon: <FiBriefcase className="text-3xl text-[#1ee8a1]" />,
                title: "Impactful Work",
                description: "Work on projects that solve real business challenges and make a measurable impact."
              },
              {
                icon: <FiUsers className="text-3xl text-[#1ee8a1]" />,
                title: "Talented Team",
                description: "Collaborate with passionate experts from diverse backgrounds and disciplines."
              },
              {
                icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-3xl text-[#1ee8a1]"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>,
                title: "Continuous Learning",
                description: "Access to training resources, conferences, and professional development opportunities."
              },
              {
                icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-3xl text-[#1ee8a1]"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path><line x1="4" y1="22" x2="4" y2="15"></line></svg>,
                title: "Growth Opportunities",
                description: "Clear career paths and opportunities to grow both technically and professionally."
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                className="bg-white p-8 rounded-xl shadow-lg text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg mb-6 bg-gray-50">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-secondary-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions Section */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-title">Open Positions</h2>
              <p className="section-subtitle">
                Explore our current job openings and find the perfect role for your skills and interests.
              </p>
            </motion.div>
          </div>

          <div className="space-y-6">
            {jobOpenings.map((job, index) => (
              <motion.div
                key={job.id}
                className="bg-white p-6 md:p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{job.title}</h3>
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="inline-block bg-gray-100 text-secondary-800 px-3 py-1 rounded-full text-sm font-medium">{job.department}</span>
                      <span className="inline-block bg-gray-100 text-secondary-800 px-3 py-1 rounded-full text-sm font-medium">{job.location}</span>
                      <span className="inline-block bg-gray-100 text-secondary-800 px-3 py-1 rounded-full text-sm font-medium">{job.type}</span>
                    </div>
                  </div>
                  <button
                    className="mt-4 md:mt-0 px-6 py-3 bg-[#1ee8a1] text-black rounded-lg hover:bg-opacity-90 transition-all inline-flex items-center justify-center"
                  >
                    <FiMail className="mr-2" />
                    Apply Now
                  </button>
                </div>

                <p className="text-secondary-600 mb-6">
                  {job.description}
                </p>

                <div>
                  <h4 className="font-bold mb-3">Requirements:</h4>
                  <ul className="list-disc pl-6 space-y-2 text-secondary-600">
                    {job.requirements.map((req, i) => (
                      <li key={i}>{req}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-title">How to Apply</h2>
              <p className="section-subtitle">
                We've made our application process straightforward so you can focus on showing us your potential.
              </p>
            </motion.div>
          </div>

          <div className="max-w-4xl mx-auto bg-gray-50 p-8 rounded-xl shadow-md">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="md:w-1/2">
                <h3 className="text-2xl font-bold mb-4">Send Us Your Resume</h3>
                <p className="text-secondary-600 mb-6">
                  If you don't see a position that matches your skills but believe you'd be a great fit for our team, 
                  we encourage you to send your resume and a cover letter explaining why you want to join Yieldcore Systems.
                </p>
                <div className="bg-white p-6 rounded-lg border border-gray-200 flex items-center space-x-4">
                  <FiMail className="text-3xl text-[#1ee8a1]" />
                  <div>
                    <p className="font-bold">Send your CV to:</p>
                    <a href="mailto:careers@yieldcore.com" className="text-[#1ee8a1] hover:underline">careers@yieldcore.com</a>
                  </div>
                </div>
              </div>

              <div className="md:w-1/2 space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 rounded-full bg-[#1ee8a1] text-black flex items-center justify-center flex-shrink-0">1</div>
                  <div>
                    <h4 className="font-bold mb-1">Submit Your Application</h4>
                    <p className="text-secondary-600">Email your resume, cover letter, and the position you're interested in.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 rounded-full bg-[#1ee8a1] text-black flex items-center justify-center flex-shrink-0">2</div>
                  <div>
                    <h4 className="font-bold mb-1">Initial Screening</h4>
                    <p className="text-secondary-600">Our recruitment team will review your application and reach out if there's a potential fit.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 rounded-full bg-[#1ee8a1] text-black flex items-center justify-center flex-shrink-0">3</div>
                  <div>
                    <h4 className="font-bold mb-1">Interview Process</h4>
                    <p className="text-secondary-600">You'll meet with team members through a series of focused interviews.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 rounded-full bg-[#1ee8a1] text-black flex items-center justify-center flex-shrink-0">4</div>
                  <div>
                    <h4 className="font-bold mb-1">Welcome to the Team!</h4>
                    <p className="text-secondary-600">If selected, you'll receive an offer and start your journey with us.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Careers;