import React from 'react';
import { Link } from 'react-router-dom';
import { FaTwitter, FaLinkedinIn, FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-primary text-background pt-20 pb-6">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center mb-6 group">
              <span className="text-3xl font-bold text-background">
                Yield<span className="text-cta group-hover:text-accent transition-colors duration-300">core</span>
              </span>
              <span className="ml-1 text-xs tracking-[0.25em] mt-1 text-background/70">SYSTEMS</span>
            </Link>
            <p className="text-subtext mb-6 max-w-md">
              Empowering businesses with advanced data science and AI solutions that deliver measurable results and drive strategic growth.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-card hover:bg-accent transition-colors duration-300 p-2 rounded-full">
                <FaTwitter className="text-background h-5 w-5" />
              </a>
              <a href="#" className="bg-card hover:bg-accent transition-colors duration-300 p-2 rounded-full">
                <FaLinkedinIn className="text-background h-5 w-5" />
              </a>
              <a href="#" className="bg-card hover:bg-accent transition-colors duration-300 p-2 rounded-full">
                <FaFacebookF className="text-background h-5 w-5" />
              </a>
              <a href="#" className="bg-card hover:bg-accent transition-colors duration-300 p-2 rounded-full">
                <FaInstagram className="text-background h-5 w-5" />
              </a>
              <a href="#" className="bg-card hover:bg-accent transition-colors duration-300 p-2 rounded-full">
                <FaYoutube className="text-background h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-background">Company</h3>
            <ul className="space-y-3">
              {['About', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    to={`/${item.toLowerCase()}`}
                    className="text-subtext hover:text-cta transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/about#team"
                  className="text-subtext hover:text-cta transition-colors"
                >
                  Team
                </Link>
              </li>
              <li>
                <Link
                  to="/careers"
                  className="text-subtext hover:text-cta transition-colors"
                >
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-background">Services</h3>
            <ul className="space-y-3">
              {['Data Strategy', 'Machine Learning', 'Business Intelligence', 'Big Data Solutions', 'AI Automation'].map((item) => (
                <li key={item}>
                  <Link
                    to={`/services#${item.toLowerCase().replace(/\s+/g, '-')}`}
                    className="text-subtext hover:text-cta transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-background">Contact</h3>
            <ul className="space-y-3 text-subtext">
              <li>
                <a href="mailto:info@yieldcoresystems.com" className="hover:text-cta transition-colors">
                  info@yieldcoresystems.com
                </a>
              </li>
              <li>
                <a href="tel:+11234567890" className="hover:text-cta transition-colors">
                  +1 (123) 456-7890
                </a>
              </li>
              <li>
                <address className="not-italic">
                  123 Data Drive<br />
                  San Francisco, CA 94105
                </address>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-card/30 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-subtext text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Yieldcore Systems. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <Link to="/privacy-policy" className="text-subtext hover:text-cta text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="text-subtext hover:text-cta text-sm transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
