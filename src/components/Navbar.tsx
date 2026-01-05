import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useTheme } from '../theme/ThemeProvider';
import ThemeToggle from './ThemeToggle';
import aiVortexOrgLogo from '../assets/AI Vortex-Org.png';
import infrabilityLogo from '../assets/infrability-logo.png';

const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'AI Lab', href: '#ai-lab' },
  { name: 'About', href: '#about' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme } = useTheme();
  const isDark = theme.tone === 'dark' || theme.tone === 'semi-dark';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
          isScrolled
            ? isDark
              ? 'bg-slate-950/80 backdrop-blur-2xl border-b border-white/10 shadow-2xl'
              : 'bg-white/80 backdrop-blur-2xl border-b border-slate-200/50 shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3 cursor-pointer"
              onClick={() => handleNavClick('#hero')}
            >
              <motion.img
                src={aiVortexOrgLogo}
                alt="AI Vortex"
                className="h-14 w-auto object-contain"
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 400 }}
              />
              <motion.img
                src={infrabilityLogo}
                alt="Infrability"
                className="h-8 w-auto object-contain"
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 400 }}
              />
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navLinks.map((link, index) => (
                <motion.button
                  key={link.name}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  onClick={() => handleNavClick(link.href)}
                  className={`relative px-4 py-2 rounded-xl font-semibold transition-all ${
                    isDark
                      ? 'text-gray-300 hover:text-white'
                      : 'text-slate-700 hover:text-slate-900'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="relative z-10">{link.name}</span>
                  <motion.div
                    className={`absolute inset-0 rounded-xl ${
                      isDark ? 'bg-white/10' : 'bg-slate-100'
                    } opacity-0 hover:opacity-100 transition-opacity`}
                    whileHover={{ scale: 1.05 }}
                  />
                </motion.button>
              ))}
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              
              {/* CTA Button - Desktop */}
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.5 }}
                whileHover={{ scale: 1.05, boxShadow: '0 10px 40px rgba(99,102,241,0.3)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleNavClick('#ai-lab')}
                className={`hidden md:block px-6 py-2.5 rounded-xl font-bold ${theme.button.base} ${theme.button.hover} shadow-lg`}
              >
                Get Started
              </motion.button>

              {/* Mobile Menu Button */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`md:hidden p-2 rounded-xl ${
                  isDark
                    ? 'bg-white/10 hover:bg-white/20'
                    : 'bg-slate-100 hover:bg-slate-200'
                } transition-colors`}
              >
                {isMobileMenuOpen ? (
                  <X className={`w-6 h-6 ${isDark ? 'text-white' : 'text-slate-900'}`} />
                ) : (
                  <Menu className={`w-6 h-6 ${isDark ? 'text-white' : 'text-slate-900'}`} />
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={`fixed inset-y-0 right-0 z-[90] w-full max-w-sm ${
              isDark
                ? 'bg-slate-950/95'
                : 'bg-white/95'
            } backdrop-blur-2xl border-l ${
              isDark ? 'border-white/10' : 'border-slate-200'
            } shadow-2xl md:hidden`}
          >
            <div className="flex flex-col h-full p-8 pt-28">
              <nav className="flex flex-col space-y-2">
                {navLinks.map((link, index) => (
                  <motion.button
                    key={link.name}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    onClick={() => handleNavClick(link.href)}
                    className={`text-left px-6 py-4 rounded-2xl font-bold text-lg transition-all ${
                      isDark
                        ? 'text-gray-300 hover:text-white hover:bg-white/10'
                        : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                    whileTap={{ scale: 0.95 }}
                  >
                    {link.name}
                  </motion.button>
                ))}
              </nav>

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.4 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleNavClick('#ai-lab')}
                className={`mt-8 px-6 py-4 rounded-2xl font-bold text-lg ${theme.button.base} ${theme.button.hover} shadow-lg`}
              >
                Get Started
              </motion.button>

              {/* Decorative gradient */}
              <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-indigo-600/10 to-transparent pointer-events-none" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 z-[80] bg-black/50 backdrop-blur-sm md:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}
