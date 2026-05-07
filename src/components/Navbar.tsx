import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Logo from './Logo';

const navLinks = [
  { name: 'Features', path: '/services' },
  { name: 'About', path: '/about' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'Privacy', path: '/privacy' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="fixed top-6 left-0 right-0 z-50 px-4 flex justify-center pointer-events-none">
      <div className="pointer-events-auto bg-white/10 backdrop-blur-xl border border-white/20 rounded-full px-4 py-2 flex items-center justify-between gap-8 shadow-2xl shadow-black/50 w-full max-w-4xl">
        <Link to="/" className="flex items-center pl-4">
          <Logo />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-medium transition-colors hover:text-white ${
                location.pathname === link.path ? 'text-white' : 'text-zinc-300'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <button
            onClick={(e) => {
              e.preventDefault();
              if (window.Calendly) {
                window.Calendly.showPopupWidget('https://calendly.com/srivastavakali8/new-meeting');
              } else {
                window.open('https://calendly.com/srivastavakali8/new-meeting', '_blank');
              }
            }}
            className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium text-black bg-white hover:bg-zinc-200 hover:scale-[1.02] active:scale-[0.98] rounded-full transition-all duration-200"
          >
            Book a call
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white p-2 pr-4"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full mt-4 left-4 right-4 bg-zinc-900/95 backdrop-blur-xl border border-white/10 rounded-3xl p-6 flex flex-col gap-4 md:hidden pointer-events-auto shadow-2xl"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-lg font-medium transition-colors ${
                  location.pathname === link.path ? 'text-white' : 'text-zinc-400'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <button
              onClick={(e) => {
                e.preventDefault();
                if (window.Calendly) {
                  window.Calendly.showPopupWidget('https://calendly.com/srivastavakali8/new-meeting');
                } else {
                  window.open('https://calendly.com/srivastavakali8/new-meeting', '_blank');
                }
              }}
              className="mt-4 inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-black bg-white hover:bg-zinc-200 active:scale-[0.98] rounded-full w-full transition-all duration-200"
            >
              Book a call
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
