import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { useTheme } from '../theme/ThemeProvider';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'Chief Technology Officer',
    company: 'TechGlobal Industries',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    quote: 'Infrability\'s AI solutions transformed our customer service operations. We saw a 65% reduction in response time and 40% increase in customer satisfaction within the first quarter. Their team\'s expertise and commitment to excellence is unmatched.',
    rating: 5,
    results: '65% faster response time, 40% higher satisfaction',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    name: 'Michael Rodriguez',
    role: 'VP of Operations',
    company: 'Enterprise Solutions Corp',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    quote: 'Working with Infrability has been a game-changer. Their VoCallIQ platform revolutionized our call center analytics. The real-time sentiment analysis and automated transcription saved us thousands of hours monthly. Highly recommend their services.',
    rating: 5,
    results: 'Saved 2,000+ hours monthly, 95% accuracy rate',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    id: 3,
    name: 'Dr. Emily Watson',
    role: 'Director of Innovation',
    company: 'Healthcare Dynamics',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    quote: 'As a Microsoft Partner, Infrability brings enterprise-grade solutions with exceptional support. Their cloud architecture is robust, secure, and scalable. We\'ve been able to handle 3x our previous capacity without any performance issues.',
    rating: 5,
    results: '3x capacity increase, 99.9% uptime',
    gradient: 'from-emerald-500 to-teal-500',
  },
];

export default function Testimonials() {
  const { theme } = useTheme();
  const isDark = theme.tone === 'dark' || theme.tone === 'semi-dark';

  return (
    <section id="testimonials" className="relative py-32">
      {/* Background */}
      <div className={`absolute inset-0 ${theme.sectionBackground}`} />

      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl ${
          isDark ? 'from-indigo-500 to-purple-500' : 'from-indigo-300 to-purple-300'
        } blur-3xl`} />
        <div className={`absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr ${
          isDark ? 'from-blue-500 to-cyan-500' : 'from-blue-300 to-cyan-300'
        } blur-3xl`} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full mb-6 ${
              isDark
                ? 'bg-indigo-500/10 border border-indigo-500/20'
                : 'bg-indigo-50 border border-indigo-200'
            }`}
          >
            <Quote className={`w-4 h-4 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`} />
            <span className={`text-sm font-semibold ${isDark ? 'text-indigo-300' : 'text-indigo-600'}`}>
              Client Success Stories
            </span>
          </motion.div>

          <h2 className={`text-5xl md:text-6xl font-black mb-6 ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Trusted by
            <span className={`block bg-gradient-to-r ${theme.accentGradient} bg-clip-text text-transparent`}>
              Industry Leaders
            </span>
          </h2>

          <p className={`text-xl max-w-3xl mx-auto ${
            isDark ? 'text-gray-300' : 'text-slate-600'
          }`}>
            See how enterprises worldwide are transforming their operations with our AI-powered solutions
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`group relative p-8 rounded-3xl overflow-hidden ${theme.card.base} ${theme.card.hover} backdrop-blur-2xl shadow-2xl`}
            >
              {/* Gradient overlay on hover */}
              <motion.div
                className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br ${testimonial.gradient}/10`}
              />

              {/* Quote icon decoration */}
              <div className="absolute top-6 right-6 opacity-10">
                <Quote className={`w-16 h-16 ${isDark ? 'text-white' : 'text-slate-900'}`} />
              </div>

              <div className="relative z-10">
                {/* Rating Stars */}
                <div className="flex items-center space-x-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + i * 0.05 }}
                    >
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    </motion.div>
                  ))}
                </div>

                {/* Quote */}
                <p className={`text-lg leading-relaxed mb-6 ${
                  isDark ? 'text-gray-200' : 'text-slate-700'
                }`}>
                  "{testimonial.quote}"
                </p>

                {/* Results Badge */}
                <div className={`inline-flex items-center px-4 py-2 rounded-xl mb-6 text-sm font-semibold ${
                  isDark
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                }`}>
                  <span className="mr-2">📈</span>
                  {testimonial.results}
                </div>

                {/* Author Info */}
                <div className="flex items-center space-x-4">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="relative"
                  >
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full border-2 border-white/20 object-cover"
                    />
                    <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${testimonial.gradient} opacity-20 blur-md`} />
                  </motion.div>
                  <div>
                    <div className={`font-bold text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {testimonial.name}
                    </div>
                    <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
                      {testimonial.role}
                    </div>
                    <div className={`text-xs font-semibold mt-1 ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>
                      {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>

              {/* Corner accent */}
              <div className={`absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl ${testimonial.gradient} opacity-10 blur-2xl`} />
            </motion.div>
          ))}
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className={`inline-flex flex-wrap items-center justify-center gap-8 px-8 py-6 rounded-2xl ${
            isDark
              ? 'bg-white/5 border border-white/10'
              : 'bg-white/80 border border-slate-200'
          } backdrop-blur-xl shadow-xl`}>
            <div className="text-center">
              <div className={`text-3xl font-black mb-1 bg-gradient-to-r ${theme.accentGradient} bg-clip-text text-transparent`}>
                98%
              </div>
              <div className={`text-sm font-semibold ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
                Client Satisfaction
              </div>
            </div>
            <div className="h-12 w-px bg-gradient-to-b from-transparent via-slate-400 to-transparent opacity-30" />
            <div className="text-center">
              <div className={`text-3xl font-black mb-1 bg-gradient-to-r ${theme.accentGradient} bg-clip-text text-transparent`}>
                50+
              </div>
              <div className={`text-sm font-semibold ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
                Enterprise Clients
              </div>
            </div>
            <div className="h-12 w-px bg-gradient-to-b from-transparent via-slate-400 to-transparent opacity-30" />
            <div className="text-center">
              <div className={`text-3xl font-black mb-1 bg-gradient-to-r ${theme.accentGradient} bg-clip-text text-transparent`}>
                4.9/5
              </div>
              <div className={`text-sm font-semibold ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
                Average Rating
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

