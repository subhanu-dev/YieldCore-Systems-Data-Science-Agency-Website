import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';
import Loader from './components/Loader';

// Admin Components
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';
import BlogEditor from './components/admin/BlogEditor';
import BlogManager from './components/admin/BlogManager';
import AdminRoute from './components/admin/AdminRoute';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import CaseStudies from './pages/CaseStudies';
import CaseStudyDetail from './pages/CaseStudyDetail';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import Contact from './pages/Contact';

function App() {
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [isAdminPage, setIsAdminPage] = useState(false);
  
  // Simulate initial loading
  useEffect(() => {
    // Simulate a minimum loading time to show the animation
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    
    return () => clearTimeout(timer);
  }, []);
  
  // Check if current page is an admin page
  useEffect(() => {
    setIsAdminPage(location.pathname.startsWith('/admin'));
  }, [location.pathname]);
  
  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Page transition variants
  const pageVariants = {
    initial: {
      opacity: 0,
      y: 20,
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeInOut",
      },
    },
    exit: {
      opacity: 0,
      transition: {
        duration: 0.3,
        ease: "easeIn",
      },
    },
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      {!isAdminPage && <Header />}
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
          >
            <Routes location={location}>
              {/* Public routes */}
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/case-studies" element={<CaseStudies />} />
              <Route path="/case-studies/:id" element={<CaseStudyDetail />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<BlogDetail />} />
              <Route path="/contact" element={<Contact />} />
              
              {/* Admin routes */}
              <Route path="/admin" element={<AdminLogin />} />
              <Route 
                path="/admin/dashboard" 
                element={<AdminRoute><AdminDashboard /></AdminRoute>} 
              />
              <Route 
                path="/admin/create-blog" 
                element={<AdminRoute><BlogEditor /></AdminRoute>} 
              />
              <Route 
                path="/admin/edit-blog/:id" 
                element={<AdminRoute><BlogEditor /></AdminRoute>} 
              />
              <Route 
                path="/admin/blog-manager" 
                element={<AdminRoute><BlogManager /></AdminRoute>} 
              />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      {!isAdminPage && <FloatingCTA />}
      {!isAdminPage && <Footer />}
    </>
  );
}

export default App;

