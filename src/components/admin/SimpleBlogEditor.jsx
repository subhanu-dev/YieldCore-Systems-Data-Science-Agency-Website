import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiCalendar, FiClock, FiShare2, FiLinkedin, FiTwitter, FiFacebook } from 'react-icons/fi';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Import the blog service
import * as blogService from '../../services/blogService';

// Note: This file is misnamed and should be `BlogDetail.jsx` in the `pages` directory.
const BlogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      setIsLoading(true);
      try {
        const blogPost = await blogService.getBlog(id);
        setPost(blogPost);
      } catch (error) {
        console.error("Error fetching blog post:", error);
        navigate('/blog'); // Redirect if post not found
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      fetchPost();
    }
  }, [id, navigate]);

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

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-primary">Post not found</h2>
          <Link to="/blog" className="mt-4 text-cta hover:text-accent">
            Back to Blog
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