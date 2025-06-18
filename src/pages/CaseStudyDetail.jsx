import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft } from 'react-icons/fi';

const CaseStudyDetail = () => {
  const { id } = useParams();

  // In a real app, you would fetch this data based on the ID parameter
  // For this example, I'll create a mock case study
  const caseStudy = {
    id: id,
    title: id === 'fintech-data-strategy' 
      ? 'Data Strategy Transformation for Global Fintech'
      : 'AI-Powered Product Recommendations for E-Commerce Giant',
    industry: id === 'fintech-data-strategy' ? 'Financial Services' : 'Retail',
    service: id === 'fintech-data-strategy' 
      ? 'Data Strategy & Consulting' 
      : 'Machine Learning Model Development',
    client: id === 'fintech-data-strategy' ? 'Leading global payment processing company' : 'Major online retailer with 50M+ monthly visitors',
    heroImage: `https://via.placeholder.com/1200x600?text=${id === 'fintech-data-strategy' ? 'Fintech+Case+Study' : 'Retail+Case+Study'}`,
    challenge: id === 'fintech-data-strategy'
      ? 'The client was struggling with fragmented data systems across multiple global offices, leading to inconsistent reporting, data silos, and significant delays in decision making. Their existing data architecture could not scale to meet growing business demands, and data governance was inconsistent.'
      : 'The client was experiencing low conversion rates and struggling to deliver personalized experiences to diverse customer segments. Their existing recommendation system relied on basic rules that didn\'t account for complex customer behaviors or real-time interactions.',
    approach: [
      id === 'fintech-data-strategy'
        ? 'Conducted comprehensive assessment of existing data landscape across all business units'
        : 'Analyzed existing customer data and interaction patterns to identify key features for the model',
      id === 'fintech-data-strategy'
        ? 'Developed enterprise data strategy aligned with 5-year business roadmap'
        : 'Built a hybrid recommendation engine combining collaborative filtering and content-based approaches',
      id === 'fintech-data-strategy'
        ? 'Designed modern cloud-based data architecture with real-time processing capabilities'
        : 'Implemented real-time model updating based on customer session behavior',
      id === 'fintech-data-strategy'
        ? 'Established data governance framework and center of excellence'
        : 'Developed A/B testing framework to continuously optimize recommendation performance',
      id === 'fintech-data-strategy'
        ? 'Created implementation roadmap with phased delivery approach'
        : 'Integrated the solution with existing e-commerce platform with minimal disruption'
    ],
    solution: id === 'fintech-data-strategy'
      ? 'We developed a comprehensive data strategy and implemented a cloud-based data platform that unified disparate data sources into a single, trusted repository. The solution included a modern data warehouse, real-time data processing pipeline, and self-service analytics capabilities. We also established a Data Governance Council and developed standardized policies and procedures.'
      : 'We developed a sophisticated recommendation engine using deep learning techniques that combined collaborative filtering with content-based approaches. The system processed customer browsing behavior, purchase history, and demographic information in real-time to generate personalized product recommendations. The solution also incorporated contextual factors such as time of day, device type, and seasonal trends.',
    results: [
      id === 'fintech-data-strategy'
        ? '47% faster time-to-insight for business analysts'
        : '32% increase in add-to-cart rate from recommendations',
      id === 'fintech-data-strategy'
        ? '63% reduction in data preparation effort'
        : '24% higher average order value for sessions with recommendation interactions',
      id === 'fintech-data-strategy'
        ? '$2.5M annual cost savings from infrastructure optimization'
        : '18% reduction in cart abandonment rate',
      id === 'fintech-data-strategy'
        ? 'Improved data quality with 99.7% accuracy'
        : '27% increase in time spent on site for new visitors',
      id === 'fintech-data-strategy'
        ? 'Enhanced regulatory compliance and reporting capabilities'
        : 'Significant improvement in long-tail product discovery'
    ],
    testimonial: {
      quote: id === 'fintech-data-strategy'
        ? "Neurolytix transformed our approach to data management and analytics. Their strategic guidance and technical expertise helped us build a data platform that has become a true competitive advantage for our business."
        : "The recommendation engine developed by Neurolytix has significantly improved our customer experience and business metrics. Their team's expertise in machine learning and ability to understand our business needs was exceptional.",
      author: id === 'fintech-data-strategy' ? 'Sarah Chen' : 'Michael Johnson',
      title: id === 'fintech-data-strategy' ? 'Chief Data Officer' : 'VP of E-commerce',
      company: id === 'fintech-data-strategy' ? 'Global Payments Inc.' : 'TrendMart'
    },
    technologies: id === 'fintech-data-strategy'
      ? ['AWS', 'Snowflake', 'Databricks', 'Airflow', 'Tableau']
      : ['Python', 'TensorFlow', 'AWS', 'Redis', 'Kafka']
  };

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-primary-900 to-primary-700 text-white">
        <div className="container-custom">
          <Link 
            to="/case-studies" 
            className="inline-flex items-center text-primary-100 hover:text-white mb-6"
          >
            <FiArrowLeft className="mr-2" /> Back to Case Studies
          </Link>
          <div className="max-w-4xl">
            <h1 className="mb-6 font-bold text-white text-4xl md:text-5xl">{caseStudy.title}</h1>
            <div className="flex flex-wrap gap-4 mb-8">
              <span className="bg-primary-800 px-3 py-1 rounded-full text-sm">
                {caseStudy.industry}
              </span>
              <span className="bg-primary-800 px-3 py-1 rounded-full text-sm">
                {caseStudy.service}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Sidebar */}
            <div className="order-2 lg:order-1">
              <div className="bg-gray-50 p-6 rounded-lg mb-8">
                <h3 className="text-lg font-semibold mb-4 text-primary-700">Client</h3>
                <p className="text-secondary-600">{caseStudy.client}</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg mb-8">
                <h3 className="text-lg font-semibold mb-4 text-primary-700">Technologies Used</h3>
                <div className="flex flex-wrap gap-2">
                  {caseStudy.technologies.map((tech) => (
                    <span 
                      key={tech} 
                      className="bg-gray-200 px-3 py-1 rounded-full text-sm text-secondary-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold mb-4 text-primary-700">Ready for similar results?</h3>
                <p className="text-secondary-600 mb-4">
                  Let's discuss how we can help you achieve your business objectives with our data science expertise.
                </p>
                <Link to="/contact" className="btn btn-primary w-full justify-center">
                  Contact Us
                </Link>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2 order-1 lg:order-2">
              <img 
                src={caseStudy.heroImage} 
                alt={caseStudy.title} 
                className="w-full h-auto rounded-lg shadow-md mb-10"
              />

              <div className="prose max-w-none">
                <h2>The Challenge</h2>
                <p>{caseStudy.challenge}</p>

                <h2>Our Approach</h2>
                <ul>
                  {caseStudy.approach.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ul>

                <h2>The Solution</h2>
                <p>{caseStudy.solution}</p>

                <h2>Results</h2>
                <ul>
                  {caseStudy.results.map((result, index) => (
                    <li key={index}>{result}</li>
                  ))}
                </ul>
              </div>

              {/* Testimonial */}
              <div className="bg-primary-50 p-8 rounded-lg mt-12 border-l-4 border-primary-600">
                <p className="text-lg italic mb-4 text-secondary-700">
                  "{caseStudy.testimonial.quote}"
                </p>
                <div>
                  <p className="font-semibold">{caseStudy.testimonial.author}</p>
                  <p className="text-secondary-600">{caseStudy.testimonial.title}, {caseStudy.testimonial.company}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Case Studies */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold mb-10">Related Case Studies</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div 
                key={item}
                className="bg-white rounded-lg overflow-hidden shadow-md transition-transform duration-300 hover:-translate-y-1"
              >
                <img 
                  src={`https://via.placeholder.com/400x300?text=Related+Case+Study+${item}`} 
                  alt={`Related Case Study ${item}`} 
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="font-semibold text-xl mb-2">Another Success Story</h3>
                  <p className="text-secondary-600 mb-4 line-clamp-3">
                    Brief summary of another successful project related to the current case study.
                  </p>
                  <Link 
                    to="/case-studies/related-case-study" 
                    className="text-primary-600 font-medium hover:text-primary-700"
                  >
                    Read more →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default CaseStudyDetail;