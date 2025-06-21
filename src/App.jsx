import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AnimationsProvider } from './context/AnimationsContext';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';
import Loader from './components/Loader';

// Admin Components
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';
import BlogManager from './components/admin/BlogManager';
import AdminRoute from './components/admin/AdminRoute';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Careers from './pages/Careers';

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
    <AnimationsProvider>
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
            <Routes>
              {/* Public routes */}
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/careers" element={<Careers />} />

              {/* Admin routes */}
              <Route path="/admin" element={<AdminLogin />} />
              <Route
                path="/admin/dashboard"
                element={<AdminRoute><AdminDashboard /></AdminRoute>}
              />
              <Route
                path="/admin/create-blog"
                element={<AdminRoute><BlogManager /></AdminRoute>}
              />
              <Route
                path="/admin/edit-blog/:id"
                element={<AdminRoute><BlogManager /></AdminRoute>}
              />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      {!isAdminPage && <FloatingCTA />}
      {!isAdminPage && <Footer />}
    </AnimationsProvider>
  );
}

export default App;


