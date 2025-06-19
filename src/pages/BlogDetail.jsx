import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiCalendar, FiClock, FiShare2, FiLinkedin, FiTwitter, FiFacebook } from 'react-icons/fi';
import { useEffect, useState } from 'react';

// Fix the import statement to use wildcard import instead of named import
import * as blogService from '../services/blogService';

const BlogDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  
  // Helper function to get reliable image URLs
  const getImageUrl = (text) => {
    return `https://dummyimage.com/800x400/0B0B0B/ffffff&text=${text}`;
  };

  useEffect(() => {
    const fetchBlog = async () => {
      setIsLoading(true);
      
      try {
        // Try to get the blog from blogService (Firebase or localStorage)
        const blogPost = await blogService.getBlogById(id);
        
        if (blogPost) {
          setPost(blogPost);
        } else {
          // If not found, check for hardcoded sample blogs
          const sampleBlogs = [
            {
              id: '1',
              title: 'Understanding AI Ethics: A Comprehensive Guide',
              author: {
                name: 'Jane Doe',
                role: 'AI Researcher',
                image: 'https://randomuser.me/api/portraits/women/1.jpg',
              },
              category: 'Artificial Intelligence',
              date: '2023-10-01',
              readTime: '5 min read',
              heroImage: 'https://dummyimage.com/1200x600/0B0B0B/ffffff&text=AI+Ethics',
              content: [
                {
                  type: 'paragraph',
                  content: 'Artificial Intelligence (AI) is transforming the world...',
                },
                {
                  type: 'heading',
                  content: 'What is AI Ethics?',
                },
                {
                  type: 'paragraph',
                  content: 'AI Ethics refers to the moral implications and responsibilities...',
                },
                {
                  type: 'image',
                  src: 'https://via.placeholder.com/800x400?text=AI+Ethics+Image',
                  alt: 'AI Ethics',
                  caption: 'Illustration of AI Ethics concepts',
                },
                {
                  type: 'list',
                  items: [
                    'Transparency',
                    'Accountability',
                    'Fairness',
                    'Privacy',
                  ],
                },
                {
                  type: 'paragraph',
                  content: 'In conclusion, AI Ethics is crucial for the responsible development...',
                },
              ],
              relatedPosts: [
                {
                  id: '2',
                  title: 'The Future of AI: Opportunities and Challenges',
                  image: 'https://dummyimage.com/400x200/0B0B0B/ffffff&text=Future+of+AI',
                },
                {
                  id: '3',
                  title: 'Getting Started with Machine Learning',
                  image: 'https://dummyimage.com/400x200/0B0B0B/ffffff&text=Machine+Learning',
                },
              ],
            },
            {
              id: '2',
              title: 'The Future of AI: Opportunities and Challenges',
              author: {
                name: 'John Smith',
                role: 'Data Scientist',
                image: 'https://randomuser.me/api/portraits/men/1.jpg',
              },
              category: 'Artificial Intelligence',
              date: '2023-09-28',
              readTime: '6 min read',
              heroImage: 'https://dummyimage.com/1200x600/0B0B0B/ffffff&text=Future+of+AI',
              content: [
                {
                  type: 'paragraph',
                  content: 'The field of AI is evolving at an unprecedented rate...',
                },
                {
                  type: 'heading',
                  content: 'Opportunities in AI',
                },
                {
                  type: 'paragraph',
                  content: 'AI offers numerous opportunities across various sectors...',
                },
                {
                  type: 'image',
                  src: 'https://via.placeholder.com/800x400?text=Future+of+AI+Image',
                  alt: 'Future of AI',
                  caption: 'Opportunities and challenges in AI',
                },
                {
                  type: 'list',
                  items: [
                    'Healthcare',
                    'Finance',
                    'Transportation',
                    'Manufacturing',
                  ],
                },
                {
                  type: 'paragraph',
                  content: 'However, with great power comes great responsibility...',
                },
              ],
              relatedPosts: [
                {
                  id: '1',
                  title: 'Understanding AI Ethics: A Comprehensive Guide',
                  image: 'https://dummyimage.com/400x200/0B0B0B/ffffff&text=AI+Ethics',
                },
                {
                  id: '3',
                  title: 'Getting Started with Machine Learning',
                  image: 'https://dummyimage.com/400x200/0B0B0B/ffffff&text=Machine+Learning',
                },
              ],
            },
            {
              id: '3',
              title: 'Getting Started with Machine Learning',
              author: {
                name: 'Alice Johnson',
                role: 'ML Engineer',
                image: 'https://randomuser.me/api/portraits/women/2.jpg',
              },
              category: 'Machine Learning',
              date: '2023-09-15',
              readTime: '7 min read',
              heroImage: 'https://dummyimage.com/1200x600/0B0B0B/ffffff&text=Machine+Learning',
              content: [
                {
                  type: 'paragraph',
                  content: 'Machine Learning (ML) is a subset of AI that enables systems...',
                },
                {
                  type: 'heading',
                  content: 'Types of Machine Learning',
                },
                {
                  type: 'list',
                  items: [
                    'Supervised Learning',
                    'Unsupervised Learning',
                    'Reinforcement Learning',
                  ],
                },
                {
                  type: 'heading',
                  content: 'Getting Started with ML',
                },
                {
                  type: 'paragraph',
                  content: 'To start with ML, one must have a strong foundation in...',
                },
                {
                  type: 'image',
                  src: 'https://via.placeholder.com/800x400?text=Machine+Learning+Image',
                  alt: 'Machine Learning',
                  caption: 'Basics of Machine Learning',
                },
                {
                  type: 'paragraph',
                  content: 'In conclusion, Machine Learning is a powerful tool...',
                },
              ],
              relatedPosts: [
                {
                  id: '1',
                  title: 'Understanding AI Ethics: A Comprehensive Guide',
                  image: 'https://dummyimage.com/400x200/0B0B0B/ffffff&text=AI+Ethics',
                },
                {
                  id: '2',
                  title: 'The Future of AI: Opportunities and Challenges',
                  image: 'https://dummyimage.com/400x200/0B0B0B/ffffff&text=Future+of+AI',
                },
              ],
            },
          ];
          
          const fallbackPost = sampleBlogs.find(blog => blog.id === id);
          
          if (fallbackPost) {
            setPost(fallbackPost);
          } else {
            setNotFound(true);
          }
        }
      } catch (error) {
        console.error("Error fetching blog:", error);
        setNotFound(true);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchBlog();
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
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cta mx-auto"></div>
          <p className="mt-4 text-subtext">Loading post...</p>
        </div>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 text-primary">404 - Post Not Found</h1>
          <p className="text-lg text-subtext mb-8">Sorry, we couldn't find the post you were looking for.</p>
          <Link 
            to="/blog" 
            className="inline-flex items-center text-accent hover:text-cta transition-colors"
          >
            <FiArrowLeft className="mr-2" /> Back to Blog
          </Link>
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
                    className="w-full bg-primary border border-card text-background placeholder-background-300 placeholder-opacity-50 rounded p-3 mb-3 focus:outline-none focus:ring-1 focus:ring-[#1ee8a1]"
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