import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Transition } from '@headlessui/react';
import { AiOutlineMenu, AiOutlineClose } from 'react-icons/ai';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-primary shadow-lg py-2' : 'bg-transparent py-4'}`}>
      <div className="container-custom">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <span className={`text-2xl font-bold ${scrolled ? 'text-background' : 'text-primary'}`}>
              Yield<span className="text-cta">core</span>
            </span>
            <span className={`ml-1 text-sm tracking-wider mt-1 ${scrolled ? 'text-background-100' : 'text-primary-600'}`}>SYSTEMS</span>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-10">
            {['Services', 'Case Studies', 'Blog', 'About', 'Contact'].map((item) => (
              <NavLink 
                key={item}
                to={`/${item.toLowerCase().replace(' ', '-')}`}
                className={({ isActive }) => 
                  `font-medium transition-colors ${
                    scrolled 
                      ? isActive 
                        ? 'text-cta' 
                        : 'text-background hover:text-cta' 
                      : isActive 
                        ? 'text-accent' 
                        : 'text-primary hover:text-accent'
                  }`
                }
              >
                {item}
              </NavLink>
            ))}
          </nav>
          
          {/* CTA Button */}
          <div className="hidden md:block">
            <Link 
              to="/contact"
              className="bg-cta text-white px-6 py-2 rounded-lg font-medium hover:bg-accent transition-colors"
            >
              Get Started
            </Link>
          </div>
          
          {/* Mobile menu button */}
          <button 
            className="md:hidden p-2 rounded-md focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <AiOutlineClose className={`h-6 w-6 ${scrolled ? 'text-background' : 'text-primary'}`} />
            ) : (
              <AiOutlineMenu className={`h-6 w-6 ${scrolled ? 'text-background' : 'text-primary'}`} />
            )}
          </button>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      <Transition
        show={isOpen}
        enter="transition ease-out duration-200"
        enterFrom="opacity-0 -translate-y-1"
        enterTo="opacity-100 translate-y-0"
        leave="transition ease-in duration-150"
        leaveFrom="opacity-100 translate-y-0"
        leaveTo="opacity-0 -translate-y-1"
      >
        <div className="md:hidden bg-primary shadow-xl">
          <div className="container-custom py-4">
            <nav className="flex flex-col space-y-4">
              {['Services', 'Case Studies', 'Blog', 'About', 'Contact'].map((item) => (
                <NavLink 
                  key={item}
                  to={`/${item.toLowerCase().replace(' ', '-')}`}
                  className={({ isActive }) => 
                    `p-2 font-medium ${isActive 
                      ? 'text-cta bg-card rounded-lg' 
                      : 'text-background hover:text-cta'
                    }`
                  }
                  onClick={() => setIsOpen(false)}
                >
                  {item}
                </NavLink>
              ))}
              <Link 
                to="/contact"
                className="bg-cta text-white px-4 py-3 rounded-lg font-medium text-center hover:bg-accent transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Get Started
              </Link>
            </nav>
          </div>
        </div>
      </Transition>
    </header>
  );
};

export default Header;
          