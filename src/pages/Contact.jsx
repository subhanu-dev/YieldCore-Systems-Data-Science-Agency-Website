import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { IoMail, IoLocationSharp, IoCall, IoCheckmarkCircle, IoWarning } from 'react-icons/io5';

const Contact = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    success: false
  });

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.id]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formState);
    // In a real application, you would send this data to your server or a form handling service
    setFormStatus({ submitted: true, success: true });
    // Reset form
    setFormState({
      name: '',
      email: '',
      phone: '',
      company: '',
      subject: '',
      message: ''
    });

    // Reset submission state after delay
    setTimeout(() => {
      setFormStatus({ submitted: false, success: false });
    }, 5000);
  };

  // Office locations
  const offices = [
    {
      id: 1,
      city: 'San Francisco',
      address: '525 Market St, Suite 1000, San Francisco, CA 94105',
      phone: '+1 (415) 555-1234',
      email: 'sf@yieldcoresystems.com',
      coordinates: { lat: 37.789925, lng: -122.399015 }
    },
    {
      id: 2,
      city: 'London',
      address: '30 St Mary Axe, London, EC3A 8BF, United Kingdom',
      phone: '+44 20 7123 4567',
      email: 'london@yieldcoresystems.com',
      coordinates: { lat: 51.5194, lng: -0.0871 }
    },
    {
      id: 3,
      city: 'Singapore',
      address: '1 Raffles Quay, #20-01, Singapore 048583',
      phone: '+65 6123 4567',
      email: 'singapore@yieldcoresystems.com',
      coordinates: { lat: 1.2825, lng: 103.8501 }
    }
  ];

  const [activeOffice, setActiveOffice] = useState(offices[0]);

  // FAQ items
  const faqItems = [
    {
      question: "What services does Yieldcore Systems provide?",
      answer: "Yieldcore Systems offers a comprehensive range of data science and AI services including data strategy consulting, machine learning model development, business intelligence dashboards, big data solutions, and AI automation. We work across industries to help businesses leverage their data assets for growth and efficiency."
    },
    {
      question: "How long does a typical project take?",
      answer: "Project timelines vary based on scope and complexity. A data strategy engagement might take 4-6 weeks, while implementation of ML models or BI dashboards typically ranges from 2-6 months depending on requirements and data readiness. We provide detailed timelines during our consultation phase."
    },
    {
      question: "Do you work with companies of all sizes?",
      answer: "Yes, we work with organizations ranging from mid-sized businesses to large enterprises. Our solutions are scalable and can be tailored to meet the specific needs and budget constraints of different sized companies."
    },
    {
      question: "What industries do you specialize in?",
      answer: "We have expertise across multiple industries including financial services, healthcare, retail, manufacturing, telecommunications, and technology. Our team includes domain experts who understand the unique challenges and opportunities in these sectors."
    },
    {
      question: "What's your approach to data security and privacy?",
      answer: "Data security and privacy are paramount in all our engagements. We adhere to industry best practices and compliance requirements (GDPR, CCPA, HIPAA, etc.) and implement robust security measures throughout our development process. We're happy to discuss specific security needs during consultation."
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-900 to-primary-700 text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="mb-6 font-bold text-white">Contact Us</h1>
            <p className="text-xl text-primary-100">
              Ready to transform your business with data science? Get in touch with our team today.
            </p>
          </div>
          <img src="https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?auto=format&fit=crop&w=1500&q=80" className="absolute inset-0 w-full h-full object-cover opacity-20 z-0" alt="Contact background" />
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="text-center p-8 bg-gray-50 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-block text-primary-600 p-3 bg-primary-50 rounded-full mb-4">
                <IoMail size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Email Us</h3>
              <p className="text-secondary-600 mb-4">Our team will respond within 24 hours</p>
              <a href="mailto:info@yieldcoresystems.com" className="text-primary-600 font-medium hover:text-primary-700">
                info@yieldcoresystems.com
              </a>
            </motion.div>

            <motion.div
              className="text-center p-8 bg-gray-50 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="inline-block text-primary-600 p-3 bg-primary-50 rounded-full mb-4">
                <IoLocationSharp size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Visit Us</h3>
              <p className="text-secondary-600 mb-4">Global headquarters</p>
              <address className="not-italic text-primary-600">
                525 Market St, Suite 1000<br />
                San Francisco, CA 94105
              </address>
            </motion.div>

            <motion.div
              className="text-center p-8 bg-gray-50 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="inline-block text-primary-600 p-3 bg-primary-50 rounded-full mb-4">
                <IoCall size={28} />
              </div>
              <h3 className="text-xl font-semibold mb-2">Call Us</h3>
              <p className="text-secondary-600 mb-4">Monday-Friday, 9am-6pm PST</p>
              <a href="tel:+14155551234" className="text-primary-600 font-medium hover:text-primary-700">
                +1 (415) 555-1234
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
              <p className="text-lg text-secondary-600 mb-8">
                Fill out the form below, and one of our data science experts will reach out to discuss how we can help solve your business challenges.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-secondary-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formState.name}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-secondary-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formState.email}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-secondary-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={formState.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-secondary-700 mb-1">
                      Company
                    </label>
                    <input
                      type="text"
                      id="company"
                      value={formState.company}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-secondary-700 mb-1">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    value={formState.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-secondary-700 mb-1">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    value={formState.message}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  ></textarea>
                </div>

                <div>
                  <button
                    type="submit"
                    className="w-full md:w-auto bg-primary-600 text-white font-medium py-3 px-8 rounded-md hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                  >
                    Send Message
                  </button>

                  {formStatus.submitted && formStatus.success && (
                    <span className="ml-4 text-green-600">
                      Thank you! Your message has been sent successfully.
                    </span>
                  )}
                </div>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-full"
            >
              <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
                <div className="h-[400px] w-full relative">
                  <iframe
                    src={`https://maps.google.com/maps?q=${activeOffice.coordinates.lat},${activeOffice.coordinates.lng}&z=15&output=embed`}
                    className="w-full h-full"
                    title={`${activeOffice.city} office location`}
                    loading="lazy"
                  ></iframe>
                </div>
              </div>

              <h3 className="text-xl font-bold mb-6">Our Offices</h3>

              <div className="flex flex-wrap gap-4">
                {offices.map((office) => (
                  <motion.div
                    key={office.id}
                    className={`p-4 rounded-lg cursor-pointer transition-all ${activeOffice.id === office.id ? 'bg-primary-50 shadow-md border-l-4 border-primary-600' : 'bg-white shadow-sm hover:shadow-md'}`}
                    onClick={() => setActiveOffice(office)}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <h4 className="font-semibold mb-2">{office.city}</h4>
                    <address className="not-italic text-sm text-secondary-600 mb-2">
                      {office.address}
                    </address>
                    <div className="flex text-sm text-primary-600">
                      <span className="flex items-center mr-4">
                        <IoCall className="mr-1" /> {office.phone}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="section-title">Frequently Asked Questions</h2>
              <p className="section-subtitle">Find answers to common questions about our services and how we work.</p>
            </motion.div>

            <div className="space-y-6">
              {faqItems.map((item, index) => (
                <motion.div
                  key={index}
                  className="card py-6 px-8"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <h3 className="text-lg font-semibold mb-3 text-primary-800">{item.question}</h3>
                  <p className="text-secondary-600">{item.answer}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
