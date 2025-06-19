import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiCalendar, FiClock, FiShare2, FiLinkedin, FiTwitter, FiFacebook } from 'react-icons/fi';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Import the blog service
import * as blogService from '../../services/blogService';

const BlogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  
  // Helper function to get reliable image URLs
  const getImageUrl = (text) => {
    return `https://dummyimage.com/800x400/0B0B0B/ffffff&text=${text}`;
  };

  useEffect(() => {
    // Check if we have locally stored blogs
    const storedBlogs = JSON.parse(localStorage.getItem('blogs') || '[]');
    const storedBlog = storedBlogs.find(blog => blog.id === id);
    
    if (storedBlog) {
      // If we have a locally stored blog with this ID, use it
      setPost(storedBlog);
    } else {
      // Otherwise, fall back to the hardcoded blog data
      const defaultPost = {
        id: id,
        title: id === 'ai-financial-forecasting' 
          ? 'How AI is Revolutionizing Financial Forecasting'
          : 'The Power of Real-time Analytics in E-commerce',
        excerpt: id === 'ai-financial-forecasting'
          ? 'Discover how machine learning models are providing unprecedented accuracy in financial predictions and market analysis.'
          : 'Real-time data processing enables e-commerce businesses to personalize customer experiences and optimize operations instantly.',
        category: id === 'ai-financial-forecasting' ? 'Artificial Intelligence' : 'Big Data',
        date: id === 'ai-financial-forecasting' ? '2023-11-15' : '2023-11-08',
        readTime: id === 'ai-financial-forecasting' ? '7 min read' : '5 min read',
        author: {
          name: id === 'ai-financial-forecasting' ? 'Dr. Emily Chen' : 'Michael Rodriguez',
          role: id === 'ai-financial-forecasting' ? 'Lead Data Scientist' : 'Head of Analytics',
          image: `https://randomuser.me/api/portraits/${id === 'ai-financial-forecasting' ? 'women/1' : 'men/2'}.jpg`
        },
        heroImage: `https://dummyimage.com/1200x600/0B0B0B/ffffff&text=${id === 'ai-financial-forecasting' ? 'AI+Financial+Forecasting' : 'Ecommerce+Analytics'}`,
        content: [
          {
            type: 'heading',
            content: id === 'ai-financial-forecasting' 
              ? 'How AI is Transforming Financial Forecasting'
              : 'The Real-time Analytics Advantage'
          },
          {
            type: 'paragraph',
            content: id === 'ai-financial-forecasting'
              ? 'Machine learning and AI are overcoming these limitations in several ways. Neural networks can capture complex non-linear relationships in financial data and automatically identify patterns that humans might miss. Deep learning models can process unstructured data like news articles, earnings call transcripts, and social media posts to gauge market sentiment and predict its impact on financial instruments.'
              : 'Real-time analytics enables e-commerce businesses to process and analyze data as it\'s generated, creating opportunities for immediate action. This capability delivers several key advantages:'
          },
          {
            type: 'list',
            items: id === 'ai-financial-forecasting' 
              ? [
                  'Enhanced accuracy: AI models have demonstrated forecast accuracy improvements of 20-30% compared to traditional methods.',
                  'Adaptive learning: ML models continuously learn from new data, automatically adjusting to changing market conditions.',
                  'Automated feature selection: AI can identify which variables are most predictive, reducing human bias.',
                  'Scenario analysis: Advanced models can simulate thousands of potential scenarios to understand risk exposures.'
                ]
              : [
                  'Personalized customer experiences based on current browsing behavior',
                  'Inventory management that responds to demand fluctuations in real time',
                  'Dynamic pricing optimization based on current market conditions',
                  'Immediate fraud detection to prevent losses',
                  'Supply chain optimization through continuous monitoring'
                ]
          },
          {
            type: 'heading',
            content: id === 'ai-financial-forecasting' 
              ? 'Real-World Applications'
              : 'Building a Real-time Analytics Infrastructure'
          },
          {
            type: 'paragraph',
            content: id === 'ai-financial-forecasting'
              ? 'Financial institutions are implementing AI-driven forecasting across various functions. Investment banks use machine learning to predict market movements and optimize trading strategies. Commercial banks apply AI to forecast loan default rates with greater precision. Insurance companies leverage these technologies to better predict claim frequencies and severities.'
              : 'Implementing real-time analytics requires a specialized technology stack designed for speed and scalability. Key components typically include:'
          },
          {
            type: 'list',
            items: id === 'ai-financial-forecasting' 
              ? [
                  'Cash flow forecasting: AI models can predict cash flow needs with greater accuracy by analyzing historical patterns, seasonal trends, and external economic factors.',
                  'Credit risk assessment: Machine learning models evaluate borrower creditworthiness using traditional and alternative data sources.',
                  'Asset price prediction: Deep learning algorithms identify patterns in market data to forecast price movements.',
                  'Economic indicator forecasting: AI systems predict GDP growth, inflation, and other macroeconomic variables by analyzing vast datasets.'
                ]
              : [
                  'Stream processing engines (Apache Kafka, Amazon Kinesis) to ingest and process data streams',
                  'In-memory databases (Redis, MemSQL) for ultra-fast data access',
                  'Real-time computation frameworks (Apache Flink, Apache Spark Streaming)',
                  'Message queuing systems to enable event-driven architectures',
                  'Visualization tools capable of real-time dashboard updates'
                ]
          },
          {
            type: 'image',
            src: `https://dummyimage.com/800x400/0B0B0B/ffffff&text=${id === 'ai-financial-forecasting' ? 'AI+Financial+Applications' : 'Real-time+Architecture'}`,
            alt: id === 'ai-financial-forecasting' ? 'AI financial applications diagram' : 'Real-time analytics architecture',
            caption: id === 'ai-financial-forecasting' ? 'Applications of AI in financial forecasting across different sectors' : 'Example architecture for real-time analytics in e-commerce'
          },
          {
            type: 'heading',
            content: id === 'ai-financial-forecasting' 
              ? 'Challenges and Considerations'
              : 'Implementation Challenges'
          },
          {
            type: 'paragraph',
            content: id === 'ai-financial-forecasting'
              ? 'While AI offers powerful capabilities for financial forecasting, several challenges must be addressed. Data quality remains paramount—AI models are only as good as the data they\'re trained on. Explainability is another concern, particularly in regulated industries where "black box" models may not satisfy compliance requirements. Finally, organizations must invest in both technology infrastructure and human expertise to fully leverage these advanced approaches.'
              : 'Implementing real-time analytics comes with several challenges. Technical hurdles include managing the volume and velocity of data, ensuring system reliability under peak loads, and maintaining data quality in accelerated processing environments. Organizations must also consider how to balance real-time insights with longer-term strategic analysis.'
          },
          {
            type: 'heading',
            content: 'Conclusion'
          },
          {
            type: 'paragraph',
            content: id === 'ai-financial-forecasting'
              ? 'Artificial intelligence is fundamentally transforming financial forecasting by enhancing accuracy, incorporating diverse data sources, and adapting quickly to changing conditions. As these technologies continue to mature, organizations that successfully integrate AI into their forecasting processes will gain a significant competitive advantage through better decision-making and risk management.'
              : 'Real-time analytics represents a paradigm shift in how e-commerce businesses understand and respond to customer behavior and market conditions. The ability to process and act on data instantly creates opportunities for enhanced customer experiences, optimized operations, and competitive differentiation. As technology continues to evolve, the capabilities and applications of real-time analytics will only expand, making it an essential investment for forward-thinking e-commerce businesses.'
          }
        ],
        relatedPosts: [
          {
            id: 'machine-learning-finance',
            title: 'Machine Learning Models for Financial Risk Assessment',
            excerpt: 'A deep dive into how machine learning is changing risk assessment in financial institutions.',
            image: 'https://dummyimage.com/400x300/083675/ffffff&text=ML+Finance'
          },
          {
            id: 'predictive-analytics',
            title: 'Predictive Analytics: Beyond the Hype',
            excerpt: 'Separating reality from marketing in the world of predictive analytics.',
            image: 'https://dummyimage.com/400x300/083675/ffffff&text=Predictive+Analytics'
          },
          {
            id: 'financial-data-ethics',
            title: 'Ethical Considerations in Financial Data Science',
            excerpt: 'Exploring the ethical implications of using AI for financial decision-making.',
            image: 'https://dummyimage.com/400x300/083675/ffffff&text=Ethics'
          }
        ]
      };
      
      // Add the default content based on the ID
      if (id === 'ai-financial-forecasting') {
        defaultPost.content = [
          {
            type: 'heading',
            content: 'How AI is Transforming Financial Forecasting'
          },
          {
            type: 'paragraph',
            content: 'Machine learning and AI are overcoming these limitations in several ways. Neural networks can capture complex non-linear relationships in financial data and automatically identify patterns that humans might miss. Deep learning models can process unstructured data like news articles, earnings call transcripts, and social media posts to gauge market sentiment and predict its impact on financial instruments.'
          },
          {
            type: 'list',
            items: [
              'Enhanced accuracy: AI models have demonstrated forecast accuracy improvements of 20-30% compared to traditional methods.',
              'Adaptive learning: ML models continuously learn from new data, automatically adjusting to changing market conditions.',
              'Automated feature selection: AI can identify which variables are most predictive, reducing human bias.',
              'Scenario analysis: Advanced models can simulate thousands of potential scenarios to understand risk exposures.'
            ]
          },
          {
            type: 'heading',
            content: 'Real-World Applications'
          },
          {
            type: 'paragraph',
            content: 'Financial institutions are implementing AI-driven forecasting across various functions. Investment banks use machine learning to predict market movements and optimize trading strategies. Commercial banks apply AI to forecast loan default rates with greater precision. Insurance companies leverage these technologies to better predict claim frequencies and severities.'
          },
          {
            type: 'list',
            items: [
              'Cash flow forecasting: AI models can predict cash flow needs with greater accuracy by analyzing historical patterns, seasonal trends, and external economic factors.',
              'Credit risk assessment: Machine learning models evaluate borrower creditworthiness using traditional and alternative data sources.',
              'Asset price prediction: Deep learning algorithms identify patterns in market data to forecast price movements.',
              'Economic indicator forecasting: AI systems predict GDP growth, inflation, and other macroeconomic variables by analyzing vast datasets.'
            ]
          },
          {
            type: 'heading',
            content: 'Challenges and Considerations'
          },
          {
            type: 'paragraph',
            content: 'While AI offers powerful capabilities for financial forecasting, several challenges must be addressed. Data quality remains paramount—AI models are only as good as the data they\'re trained on. Explainability is another concern, particularly in regulated industries where "black box" models may not satisfy compliance requirements. Finally, organizations must invest in both technology infrastructure and human expertise to fully leverage these advanced approaches.'
          },
          {
            type: 'heading',
            content: 'Conclusion'
          },
          {
            type: 'paragraph',
            content: 'Artificial intelligence is fundamentally transforming financial forecasting by enhancing accuracy, incorporating diverse data sources, and adapting quickly to changing conditions. As these technologies continue to mature, organizations that successfully integrate AI into their forecasting processes will gain a significant competitive advantage through better decision-making and risk management.'
          }
        ];
      } else {
        defaultPost.content = [
          {
            type: 'heading',
            content: 'The Real-time Analytics Advantage'
          },
          {
            type: 'paragraph',
            content: 'Real-time analytics enables e-commerce businesses to process and analyze data as it\'s generated, creating opportunities for immediate action. This capability delivers several key advantages:'
          },
          {
            type: 'list',
            items: [
              'Personalized customer experiences based on current browsing behavior',
              'Inventory management that responds to demand fluctuations in real time',
              'Dynamic pricing optimization based on current market conditions',
              'Immediate fraud detection to prevent losses',
              'Supply chain optimization through continuous monitoring'
            ]
          },
          {
            type: 'heading',
            content: 'Building a Real-time Analytics Infrastructure'
          },
          {
            type: 'paragraph',
            content: 'Implementing real-time analytics requires a specialized technology stack designed for speed and scalability. Key components typically include:'
          },
          {
            type: 'list',
            items: [
              'Stream processing engines (Apache Kafka, Amazon Kinesis) to ingest and process data streams',
              'In-memory databases (Redis, MemSQL) for ultra-fast data access',
              'Real-time computation frameworks (Apache Flink, Apache Spark Streaming)',
              'Message queuing systems to enable event-driven architectures',
              'Visualization tools capable of real-time dashboard updates'
            ]
          },
          {
            type: 'heading',
            content: 'Implementation Challenges'
          },
          {
            type: 'paragraph',
            content: 'Implementing real-time analytics comes with several challenges. Technical hurdles include managing the volume and velocity of data, ensuring system reliability under peak loads, and maintaining data quality in accelerated processing environments. Organizations must also consider how to balance real-time insights with longer-term strategic analysis.'
          },
          {
            type: 'heading',
            content: 'Conclusion'
          },
          {
            type: 'paragraph',
            content: 'Real-time analytics represents a paradigm shift in how e-commerce businesses understand and respond to customer behavior and market conditions. The ability to process and act on data instantly creates opportunities for enhanced customer experiences, optimized operations, and competitive differentiation. As technology continues to evolve, the capabilities and applications of real-time analytics will only expand, making it an essential investment for forward-thinking e-commerce businesses.'
          }
        ];
      }
      
      setPost(defaultPost);
    }
  }, [id]);

  // Update the image URLs in post.content
  useEffect(() => {
    if (post?.content) {
      const updatedContent = post.content.map(block => {
        if (block.type === 'image' && block.src && block.src.includes('via.placeholder.com')) {
          const textMatch = block.src.match(/text=(.+)/);
          const text = textMatch ? textMatch[1] : 'Image';
          block.src = `https://dummyimage.com/800x400/0B0B0B/ffffff&text=${text}`;
        }
        return block;
      });
      
      setPost({
        ...post,
        content: updatedContent
      });
    }
  }, [post?.id]);

  // Format date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };
  
  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cta mx-auto"></div>
          <p className="mt-4 text-subtext">Loading post...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 bg-background">
        <div className="container-custom">
          <Link 
            to="/blog" 
            className="inline-flex items-center text-[#1ee8a1] hover:text-[#1ee8a1]/80 mb-6 transition-colors"
          >
            <FiArrowLeft className="mr-2" /> Back to Blog
          </Link>
          
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <span className="bg-[#1ee8a1] bg-opacity-10 text-[#1ee8a1] rounded-full px-3 py-1 text-sm font-medium">
                {post.category}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-primary">{post.title}</h1>
            
            <div className="flex items-center mb-8">
              <img 
                src={post.author.image} 
                alt={post.author.name} 
                className="h-12 w-12 rounded-full mr-4"
              />
              <div>
                <p className="font-medium text-primary">{post.author.name}</p>
                <p className="text-sm text-subtext">{post.author.role}</p>
              </div>
              <div className="ml-auto flex items-center text-subtext">
                <span className="flex items-center mr-4">
                  <FiCalendar className="mr-1" /> {formatDate(post.date)}
                </span>
                <span className="flex items-center">
                  <FiClock className="mr-1" /> {post.readTime}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Featured Image */}
      <section className="pb-16 pt-4 bg-background">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <img 
              src={post.heroImage} 
              alt={post.title}
              className="w-full h-auto rounded-xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="pb-16 bg-background">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Main Content */}
            <div className="lg:w-2/3">
              <motion.div 
                className="prose prose-lg max-w-none prose-headings:text-primary prose-p:text-primary prose-p:opacity-90"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                {post.content.map((block, index) => {
                  if (block.type === 'paragraph') {
                    return <p key={index}>{block.content}</p>
                  }
                  if (block.type === 'heading') {
                    return <h2 key={index} className="text-2xl font-bold mt-12 mb-6 text-primary">{block.content}</h2>
                  }
                  if (block.type === 'image') {
                    return (
                      <figure key={index} className="my-8">
                        <img 
                          src={block.src} 
                          alt={block.alt}
                          className="w-full h-auto rounded-lg"
                        />
                        {block.caption && (
                          <figcaption className="text-center text-sm text-subtext mt-2">
                            {block.caption}
                          </figcaption>
                        )}
                      </figure>
                    )
                  }
                  if (block.type === 'list') {
                    return (
                      <ul key={index} className="space-y-2 my-6">
                        {block.items.map((item, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-[#1ee8a1] mr-2">•</span>
                            <span className="text-primary opacity-90">{item}</span>
                          </li>
                        ))}
                      </ul>
                    )
                  }
                  return null;
                })}
              </motion.div>
              
              {/* Author Bio */}
              <div className="mt-16 p-6 bg-background-50 rounded-xl border border-background-200">
                <div className="flex items-center">
                  <img 
                    src={post.author.image} 
                    alt={post.author.name} 
                    className="h-16 w-16 rounded-full mr-4"
                  />
                  <div>
                    <p className="font-semibold text-lg text-primary">{post.author.name}</p>
                    <p className="text-subtext">{post.author.role}</p>
                  </div>
                </div>
                <p className="mt-4 text-primary opacity-80">
                  {post.author.name} is a data science expert with over 10 years of experience in the field. 
                  Specializing in {post.category}, they have helped numerous enterprises implement 
                  data-driven solutions that deliver measurable business impact.
                </p>
              </div>
              
              {/* Share */}
              <div className="mt-8">
                <p className="font-semibold flex items-center mb-3 text-primary">
                  <FiShare2 className="mr-2" /> Share this article
                </p>
                <div className="flex space-x-4">
                  <a href="#" className="p-2 bg-[#0e76a8] text-white rounded-full hover:opacity-90">
                    <FiLinkedin />
                  </a>
                  <a href="#" className="p-2 bg-[#1DA1F2] text-white rounded-full hover:opacity-90">
                    <FiTwitter />
                  </a>
                  <a href="#" className="p-2 bg-[#4267B2] text-white rounded-full hover:opacity-90">
                    <FiFacebook />
                  </a>
                </div>
              </div>
            </div>
            
            {/* Sidebar */}
            <div className="lg:w-1/3 space-y-8">
              {/* Related Posts */}
              <div className="bg-background-50 p-6 rounded-xl border border-background-200">
                <h3 className="text-xl font-bold mb-6 text-primary">Related Articles</h3>
                <div className="space-y-6">
                  {post.relatedPosts.map((relatedPost) => (
                    <div key={relatedPost.id} className="flex items-start">
                      <img 
                        src={relatedPost.image} 
                        alt={relatedPost.title} 
                        className="w-20 h-20 rounded object-cover mr-3"
                      />
                      <div>
                        <h4 className="font-medium line-clamp-2 text-primary hover:text-accent transition-colors">
                          <Link to={`/blog/${relatedPost.id}`}>
                            {relatedPost.title}
                          </Link>
                        </h4>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Categories */}
              <div className="bg-background-50 p-6 rounded-xl border border-background-200">
                <h3 className="text-xl font-bold mb-6 text-primary">Categories</h3>
                <div className="space-y-2">
                  {['Artificial Intelligence', 'Big Data', 'Business Intelligence', 'Data Engineering', 'Machine Learning', 'Strategy'].map((category) => (
                    <Link 
                      key={category}
                      to={`/blog?category=${category}`}
                      className="block py-2 px-3 rounded hover:bg-background-100 text-primary opacity-80 hover:text-[#1ee8a1] hover:opacity-100 transition-colors"
                    >
                      {category}
                    </Link>
                  ))}
                </div>
              </div>
              
              {/* Newsletter */}
              <div className="bg-card text-background p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-2">Subscribe to Our Newsletter</h3>
                <p className="text-background-100 mb-4">
                  Get the latest insights on data science and AI delivered to your inbox.
                </p>
                <form>
                  <input 
                    type="email"
                    placeholder="Your email address"
                    className="w-full bg-primary border border-card text-background placeholder-background-300 placeholder-opacity-50 rounded p-3 mb-3 focus:outline-none focus:ring-1 focus:ring-cta"
                  />
                  <button 
                    type="submit"
                    className="w-full bg-[#1ee8a1] text-background font-medium py-2 rounded hover:bg-[#1ee8a1]/90 transition-colors"
                  >
                    Subscribe
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Next/Prev Posts */}
      <section className="py-16 bg-background-100">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between">
            <Link 
              to="/blog/previous-post" 
              className="bg-background p-6 rounded-lg shadow-md mb-6 md:mb-0 md:mr-6 flex-1 transition-transform hover:-translate-y-1"
            >
              <span className="text-[#1ee8a1] block mb-2">← Previous Article</span>
              <h3 className="font-bold text-xl text-primary">Data Security in the Age of AI: Best Practices</h3>
            </Link>
            
            <Link 
              to="/blog/next-post" 
              className="bg-background p-6 rounded-lg shadow-md flex-1 text-right transition-transform hover:-translate-y-1"
            >
              <span className="text-[#1ee8a1] block mb-2">Next Article →</span>
              <h3 className="font-bold text-xl text-primary">The Rise of AutoML: Democratizing Machine Learning</h3>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogDetail;