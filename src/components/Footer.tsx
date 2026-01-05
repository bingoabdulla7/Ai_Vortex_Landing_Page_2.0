import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Mail, MapPin, Phone } from 'lucide-react';
import { useTheme } from '../theme/ThemeProvider';
import aiVortexOrgLogo from '../assets/AI Vortex-Org.png';
import infrabilityLogo from '../assets/infrability-logo.png';

const socialLinks = [
  { icon: Linkedin, href: '#', label: 'LinkedIn', gradient: 'from-blue-500 to-blue-600' },
  { icon: Github, href: '#', label: 'GitHub', gradient: 'from-gray-700 to-gray-900' },
  { icon: Twitter, href: '#', label: 'Twitter', gradient: 'from-sky-400 to-blue-500' },
  { icon: Mail, href: 'mailto:contact@infrability.com', label: 'Email', gradient: 'from-red-500 to-pink-500' },
];

const footerLinks = [
  {
    title: 'Solutions',
    links: ['AI Services', 'Cloud Architecture', 'Automation', 'Consulting'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Careers', 'Partners', 'Contact'],
  },
  {
    title: 'Resources',
    links: ['Documentation', 'Blog', 'Case Studies', 'Support'],
  },
];

export default function Footer() {
  const { theme } = useTheme();
  const isDark = theme.tone === 'dark' || theme.tone === 'semi-dark';

  return (
    <footer id="contact" className={`relative py-20 ${theme.sectionBackground}`}>
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className={`absolute top-0 left-0 w-96 h-96 bg-gradient-to-br ${
          isDark 
            ? 'from-indigo-500 to-purple-500' 
            : theme.id === 'professional'
              ? 'from-blue-200/30 to-indigo-200/30'
              : 'from-indigo-400 to-purple-400'
        } blur-3xl`} />
        <div className={`absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl ${
          isDark 
            ? 'from-blue-500 to-cyan-500' 
            : theme.id === 'professional'
              ? 'from-indigo-200/30 to-blue-200/30'
              : 'from-blue-400 to-cyan-400'
        } blur-3xl`} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              {/* Logo Stack - Similar to Navbar */}
              <div className="flex items-center space-x-3 mb-4">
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
              </div>
              <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
                Pioneering AI innovation and digital transformation for enterprises worldwide.
              </p>
            </motion.div>

            {/* Social Links */}
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    className={`p-3 rounded-xl ${
                      isDark
                        ? 'bg-white/5 hover:bg-white/10 border border-white/10'
                        : 'bg-white hover:bg-slate-50 border border-slate-200'
                    } transition-all group`}
                    aria-label={social.label}
                  >
                    <Icon className={`w-5 h-5 ${isDark ? 'text-gray-400 group-hover:text-white' : 'text-slate-600 group-hover:text-slate-900'}`} />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Links Sections */}
          {footerLinks.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: sectionIndex * 0.1 }}
            >
              <h4 className={`text-lg font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: sectionIndex * 0.1 + linkIndex * 0.05 }}
                  >
                    <a
                      href="#"
                      className={`text-sm transition-colors ${
                        isDark
                          ? 'text-gray-400 hover:text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`p-8 rounded-2xl mb-12 ${theme.card.base} ${theme.card.hover} backdrop-blur-xl`}
        >
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg ${
                isDark ? 'bg-indigo-500/20' : 'bg-indigo-50'
              }`}>
                <MapPin className={`w-5 h-5 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`} />
              </div>
              <div>
                <div className={`text-xs font-semibold mb-1 ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>
                  Location
                </div>
                <div className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Piscataway, NJ, USA
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg ${
                isDark ? 'bg-purple-500/20' : 'bg-purple-50'
              }`}>
                <Mail className={`w-5 h-5 ${isDark ? 'text-purple-400' : 'text-purple-600'}`} />
              </div>
              <div>
                <div className={`text-xs font-semibold mb-1 ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>
                  Email
                </div>
                <div className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  contact@infrability.com
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg ${
                isDark ? 'bg-emerald-500/20' : 'bg-emerald-50'
              }`}>
                <Phone className={`w-5 h-5 ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`} />
              </div>
              <div>
                <div className={`text-xs font-semibold mb-1 ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>
                  Support
                </div>
                <div className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  24/7 Available
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className={`pt-8 border-t ${isDark ? 'border-white/10' : 'border-slate-200'}`}
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className={`text-sm ${isDark ? 'text-gray-500' : 'text-slate-600'}`}>
              © {new Date().getFullYear()} Infrability Solutions. All rights reserved.
            </div>
            <div className="flex space-x-6">
              <a
                href="#"
                className={`text-sm transition-colors ${
                  isDark
                    ? 'text-gray-500 hover:text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className={`text-sm transition-colors ${
                  isDark
                    ? 'text-gray-500 hover:text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Terms of Service
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
