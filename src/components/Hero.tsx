import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles, Zap, TrendingUp } from 'lucide-react';
import { useTheme } from '../theme/ThemeProvider';
import { useRef } from 'react';

export default function Hero() {
  const { theme } = useTheme();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);

  const isDark = theme.tone === 'dark' || theme.tone === 'semi-dark';

  const backgroundClass = (() => {
    switch (theme.id) {
      case 'neo':
        return 'from-[#0a0118] via-[#0d1225] to-[#1a0f2e]';
      case 'cyber':
        return 'from-[#0f1117] via-[#181a2d] to-[#0f0f1e]';
      case 'aurora':
        return 'from-white via-indigo-50 to-purple-50';
      case 'gradient':
        return 'from-[#f0f9ff] via-[#dbeafe] to-[#fae8ff]';
      case 'lumina':
        return 'from-white via-gray-50 to-slate-100';
      case 'professional':
        return 'from-white via-slate-50 to-white';
      default:
        return 'from-slate-950 via-indigo-950 to-slate-900';
    }
  })();

  const statCards = [
    { icon: Sparkles, label: 'AI Solutions', value: '10+', color: 'from-blue-500 to-cyan-500' },
    { icon: Zap, label: 'Active Projects', value: '25+', color: 'from-purple-500 to-pink-500' },
    { icon: TrendingUp, label: 'Client Success', value: '98%', color: 'from-emerald-500 to-teal-500' },
  ];

  return (
    <section 
      ref={containerRef}
      id="hero" 
      className="relative min-h-screen flex items-start justify-center overflow-hidden pt-10"
    >
      {/* Animated Background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${backgroundClass}`} />
      
      {/* Animated Grid */}
      <div className="absolute inset-0 opacity-20">
        <div className={`absolute inset-0 ${isDark ? 'bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)]' : 'bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)]'} bg-[size:64px_64px]`} />
      </div>

      {/* Floating Orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(99,102,241,0.4) 0%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 30, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(236,72,153,0.4) 0%, transparent 70%)',
        }}
        animate={{
          scale: [1.2, 1, 1.2],
          x: [0, -30, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Content */}
      <motion.div 
        style={{ y, opacity, scale }}
        className="relative z-10 max-w-7xl mx-auto px-6 text-center py-12"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-1"
        >
          <motion.div 
            className={`inline-flex items-center space-x-2 px-6 py-3 rounded-full ${
              isDark 
                ? 'bg-white/5 border border-white/10 backdrop-blur-xl' 
                : 'bg-white/80 border border-indigo-200/50 backdrop-blur-xl shadow-xl'
            }`}
            whileHover={{ scale: 1.05, y: -2 }}
          >
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className={`text-sm font-semibold ${isDark ? 'text-gray-200' : 'text-slate-700'}`}>
              Microsoft Partner • Innovation Leader
            </span>
          </motion.div>
        </motion.div>

        {/* Main Headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            <span className={`block bg-gradient-to-r ${theme.accentGradient} bg-clip-text text-transparent`}>
              AI Innovation
            </span>
            <span className={isDark ? 'text-white' : 'text-slate-900'}>
              That Transforms
            </span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className={`text-xl md:text-2xl mb-12 max-w-4xl mx-auto leading-relaxed ${
            isDark ? 'text-gray-300' : 'text-slate-600'
          }`}
        >
          Empowering enterprises with cutting-edge AI solutions, intelligent automation, 
          and cloud-native architectures. Built for tomorrow, delivered today.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(99,102,241,0.3)' }}
            whileTap={{ scale: 0.95 }}
            className={`group relative px-8 py-4 rounded-2xl font-bold text-lg overflow-hidden ${theme.button.base} ${theme.button.hover}`}
            onClick={() => document.getElementById('ai-lab')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span className="relative z-10 flex items-center space-x-2">
              <span>Explore AI Lab</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-8 py-4 rounded-2xl font-bold text-lg ${
              isDark
                ? 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                : 'bg-slate-900/5 hover:bg-slate-900/10 text-slate-900 border border-slate-200'
            } backdrop-blur-xl transition-all`}
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Learn More
          </motion.button>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          {statCards.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`relative group p-6 rounded-2xl ${
                isDark
                  ? 'bg-white/5 border border-white/10'
                  : 'bg-white/80 border border-slate-200/50'
              } backdrop-blur-2xl shadow-2xl overflow-hidden`}
            >
              {/* Animated gradient background */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity`}
              />
              
              <div className="relative z-10">
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${stat.color} mb-4`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className={`text-4xl font-black mb-2 bg-gradient-to-br ${stat.color} bg-clip-text text-transparent`}>
                  {stat.value}
                </div>
                <div className={`text-sm font-semibold ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className={`w-6 h-10 rounded-full border-2 ${
            isDark ? 'border-white/30' : 'border-slate-400/50'
          } flex items-start justify-center p-2`}
        >
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className={`w-1.5 h-1.5 rounded-full ${
              isDark ? 'bg-white' : 'bg-slate-600'
            }`}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
