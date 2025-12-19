import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Terminal } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/#home' },
    { name: 'About Me', path: '/#about' },
    { name: 'Passion', path: '/#passion' },
    { name: 'Projects', path: '/#projects' },
    { name: 'CV', path: '/#resume' },
    { name: 'Contact', path: '/#contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/#home' && location.pathname === '/' && !location.hash) return true;
    return location.pathname + location.hash === path;
  };

  const isAtTop = !scrolled && location.pathname === '/';

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isAtTop 
          ? 'bg-transparent border-b border-transparent' 
          : 'bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/#home" className="flex items-center space-x-2">
              <Terminal className={`h-8 w-8 ${isAtTop ? 'text-white' : 'text-brand-primary'}`} />
              <span className={`text-xl font-bold tracking-wider ${isAtTop ? 'text-white' : 'text-brand-text'}`}>
                THATO <span className={isAtTop ? 'text-purple-300' : 'text-brand-primary'}>MPHAHLELE</span>
              </span>
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-1 py-2 text-sm font-medium transition-all duration-200 border-b-2 ${
                    isActive(link.path)
                      ? isAtTop ? 'border-white text-white' : 'border-brand-primary text-brand-primary'
                      : isAtTop ? 'border-transparent text-slate-300 hover:text-white' : 'border-transparent text-slate-600 hover:text-brand-primary hover:border-brand-primary/30'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`inline-flex items-center justify-center p-2 rounded-md focus:outline-none ${
                isAtTop 
                  ? 'text-white hover:bg-white/10' 
                  : 'text-slate-600 hover:text-brand-primary hover:bg-slate-50'
              }`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu - Keep white background for readability */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 text-base font-medium transition-colors duration-200 ${
                  isActive(link.path)
                    ? 'text-brand-primary font-bold'
                    : 'text-slate-600 hover:text-brand-primary'
                }`}
              >
                <span className={isActive(link.path) ? 'border-b-2 border-brand-primary' : ''}>
                  {link.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;