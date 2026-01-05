import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Lightbulb, Loader, Medal, Sparkles, Rocket } from 'lucide-react';
import { useTheme } from '../theme/ThemeProvider';

type TabType = 'featured' | 'production' | 'under-production' | 'ideas';

const tabs = [
  { id: 'featured' as TabType, label: 'Featured', icon: Medal, description: 'Top solutions' },
  { id: 'production' as TabType, label: 'Live Solutions', icon: Rocket, description: 'Ready to use' },
  { id: 'under-production' as TabType, label: 'In Development', icon: Loader, description: 'Coming soon' },
  { id: 'ideas' as TabType, label: 'Innovation Lab', icon: Lightbulb, description: 'Future concepts' },
];

const productionProjects = [
  {
    name: 'VoCallIQ',
    description:
      'AI-powered voice analytics platform that transforms conversations into actionable insights with real-time sentiment analysis and automated transcription.',
    logo: '/final_vocalliq-logo.png',
    url: 'http://localhost:3000',
    features: ['Real-time Analytics', 'AI Transcription', 'Sentiment Analysis'],
    gradient: 'from-blue-600 to-cyan-500',
  },
  {
    name: 'AI Email & Task Analystics',
    description:
      'AI-powered email automation with a customer intelligence platform that analyzes visit patterns and behavior. Together, they enhance operational efficiency and provide actionable insights to improve customer engagement and decision-making.',
    logo: '/final_vocalliq-logo.png',
    url: 'http://localhost:5000',
    features: ['Operational Analytics', 'Email Automation', 'Customer Intelligence'],
    // Slightly different hover/brand gradient compared to VoCallIQ
    gradient: 'from-emerald-600 to-teal-500',
  },
  {
    name: 'Sales Agent',
    description:
      'A conversational sales intelligence agent that answers natural-language questions about ACME Electricals sales data and returns interactive charts and insights powered by OpenAI and FastAPI',
    logo: '/final_vocalliq-logo.png',
    url: 'http://localhost:3000',
    features: ['Natural Language Queries', 'Interactive Charts', 'Sales Intelligence'],
    gradient: 'from-pink-500 to-rose-500',
  },
];

const underProductionProjects = [
  {
    name: 'KYC Intelligence',
    description: 'Advanced AI-powered fraud detection and KYC verification system with real-time risk assessment and compliance monitoring.',
    status: 'Beta Testing',
    progress: 75,
    eta: 'Q1 2025',
    features: ['AI Fraud Detection', 'Real-time Verification', 'Risk Scoring'],
    gradient: 'from-purple-600 to-pink-500',
  },
  {
    name: 'PredictiveOps',
    description: 'Next-generation operational intelligence platform delivering predictive analytics and automated decision-making capabilities.',
    status: 'Active Development',
    progress: 45,
    eta: 'Q2 2025',
    features: ['Predictive Analytics', 'Auto-scaling', 'Smart Alerts'],
    gradient: 'from-emerald-600 to-teal-500',
  },
];

const ideaProjects = [
  {
    name: 'VisionX',
    description: 'Revolutionary computer vision suite powered by cutting-edge AI for enterprise-grade visual recognition and analysis.',
    stage: 'Research Phase',
    icon: '🔍',
    potential: 'High Impact',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    name: 'NeuraFlow',
    description: 'Cognitive process optimization engine that learns and adapts to streamline complex business workflows automatically.',
    stage: 'Concept Validation',
    icon: '🧠',
    potential: 'Disruptive',
    gradient: 'from-violet-500 to-purple-600',
  },
  {
    name: 'DataSphere',
    description: 'Unified intelligence platform that synthesizes multi-dimensional data sources into coherent, actionable business insights.',
    stage: 'Architecture Design',
    icon: '🌐',
    potential: 'Strategic',
    gradient: 'from-blue-500 to-indigo-600',
  },
];

const featuredProjects = [
  {
    type: 'production' as const,
    project: productionProjects[0],
  },
  {
    type: 'production' as const,
    project: productionProjects[1],
  },
  {
    type: 'production' as const,
    project: productionProjects[2],
  },
  {
    type: 'under-production' as const,
    project: underProductionProjects[0],
  },
];

export default function AILab() {
  const [activeTab, setActiveTab] = useState<TabType>('featured');
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const { theme } = useTheme();
  const isDark = theme.tone === 'dark' || theme.tone === 'semi-dark';

  return (
    <section id="ai-lab" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className={`absolute inset-0 ${theme.sectionBackground}`} />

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
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 mb-6"
          >
            <Sparkles className="w-4 h-4 text-indigo-500" />
            <span className={`text-sm font-semibold ${isDark ? 'text-indigo-300' : 'text-indigo-600'}`}>
              AI Innovation Lab
            </span>
          </motion.div>

          <h2 className={`text-5xl md:text-6xl font-black mb-6 ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Explore Our
            <span className={`block bg-gradient-to-r ${theme.accentGradient} bg-clip-text text-transparent`}>
              AI Solutions
            </span>
          </h2>

          <p className={`text-xl max-w-3xl mx-auto ${
            isDark ? 'text-gray-300' : 'text-slate-600'
          }`}>
            From production-ready solutions to cutting-edge innovations, discover how we're shaping the future with AI
          </p>
        </motion.div>

        {/* Enhanced Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <div className={`relative flex flex-wrap justify-center gap-4 p-2 rounded-3xl ${theme.card.base} backdrop-blur-xl shadow-2xl`}>
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-6 py-4 rounded-2xl font-semibold transition-all ${
                    isActive
                      ? isDark
                        ? 'text-white'
                        : 'text-slate-900'
                      : isDark
                        ? 'text-gray-400 hover:text-gray-200'
                        : 'text-slate-600 hover:text-slate-900'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className={`absolute inset-0 rounded-2xl ${
                        isDark
                          ? 'bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border border-indigo-500/30'
                          : 'bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200'
                      }`}
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <div className="relative z-10 flex items-center space-x-3">
                    <Icon className={`w-5 h-5 ${isActive ? 'animate-pulse' : ''}`} />
                    <div className="text-left">
                      <div className="font-bold">{tab.label}</div>
                      <div className={`text-xs ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
                        {tab.description}
                      </div>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {/* Featured Projects */}
            {activeTab === 'featured' && (
              <div className="grid md:grid-cols-2 gap-8">
                {featuredProjects.map(({ type, project }) => (
                  <motion.div
                    key={`${type}-${project.name}`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.02, y: -8 }}
                    onHoverStart={() => setHoveredCard(project.name)}
                    onHoverEnd={() => setHoveredCard(null)}
                    className={`group relative p-8 rounded-3xl overflow-hidden ${theme.card.base} ${theme.card.hover} backdrop-blur-2xl shadow-2xl`}
                  >
                    {/* Animated gradient overlay */}
                    <motion.div
                      className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br ${
                        'gradient' in project ? project.gradient : 'from-blue-600/10 to-purple-600/10'
                      }`}
                      initial={false}
                    />

                    {/* Glowing border effect */}
                    <motion.div
                      className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${
                          isDark ? 'rgba(139, 92, 246, 0.3)' : 'rgba(99, 102, 241, 0.3)'
                        }, transparent)`,
                      }}
                      animate={hoveredCard === project.name ? {
                        x: ['-100%', '100%'],
                      } : {}}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />

                    <div className="relative z-10">
                      {type === 'production' ? (
                        <>
                          <div className="flex items-start justify-between mb-6">
                            <img
                              src={project.logo}
                              alt={project.name}
                              className="h-16 object-contain brightness-0 dark:brightness-100 dark:invert"
                              onError={(e) => {
                                (e.target as HTMLImageElement).style.display = 'none';
                              }}
                            />
                            <motion.span
                              animate={{ scale: [1, 1.1, 1] }}
                              transition={{ duration: 2, repeat: Infinity }}
                              className="px-4 py-2 rounded-xl text-sm font-bold bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg"
                            >
                              🚀 Live
                            </motion.span>
                          </div>

                          <h3 className={`text-3xl font-black mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                            {project.name}
                          </h3>
                          <p className={`text-lg mb-6 leading-relaxed ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>
                            {project.description}
                          </p>

                          {project.features && (
                            <div className="flex flex-wrap gap-2 mb-6">
                              {project.features.map((feature, idx) => (
                                <span
                                  key={idx}
                                  className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                                    isDark
                                      ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                                      : 'bg-indigo-50 text-indigo-600 border border-indigo-200'
                                  }`}
                                >
                                  {feature}
                                </span>
                              ))}
                            </div>
                          )}

                          <motion.a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05, boxShadow: '0 10px 40px rgba(99,102,241,0.3)' }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
                          >
                            <span>Launch Application</span>
                            <ExternalLink className="w-5 h-5" />
                          </motion.a>
                        </>
                      ) : (
                        <>
                          <div className="flex items-start justify-between mb-6">
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                              className={`p-3 rounded-xl bg-gradient-to-br ${project.gradient}`}
                            >
                              <Loader className="w-6 h-6 text-white" />
                            </motion.div>
                            <div className="text-right">
                              <div className={`text-xs font-semibold mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                                ETA: {project.eta}
                              </div>
                              <span className={`px-3 py-1 rounded-lg text-xs font-bold ${
                                isDark
                                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                                  : 'bg-purple-50 text-purple-600 border border-purple-200'
                              }`}>
                                {project.status}
                              </span>
                            </div>
                          </div>

                          <h3 className={`text-3xl font-black mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                            {project.name}
                          </h3>
                          <p className={`text-lg mb-6 leading-relaxed ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>
                            {project.description}
                          </p>

                          {project.features && (
                            <div className="flex flex-wrap gap-2 mb-6">
                              {project.features.map((feature, idx) => (
                                <span
                                  key={idx}
                                  className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                                    isDark
                                      ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                                      : 'bg-purple-50 text-purple-600 border border-purple-200'
                                  }`}
                                >
                                  {feature}
                                </span>
                              ))}
                            </div>
                          )}

                          <div className="space-y-3">
                            <div className="flex justify-between items-center">
                              <span className={`text-sm font-semibold ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
                                Development Progress
                              </span>
                              <span className={`text-lg font-black bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent`}>
                                {project.progress}%
                              </span>
                            </div>
                            <div className={`h-3 overflow-hidden relative ${
                              isDark ? 'bg-white/10' : 'bg-slate-200'
                            }`}>
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${project.progress}%` }}
                                transition={{ duration: 1.5, ease: 'easeOut' }}
                                className={`h-full bg-gradient-to-r ${project.gradient} relative overflow-hidden`}
                              >
                                <motion.div
                                  className="absolute inset-y-0 w-3/4 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                                  animate={{ 
                                    x: ['-100%', '200%']
                                  }}
                                  transition={{ 
                                    duration: 2.5, 
                                    repeat: Infinity, 
                                    ease: 'linear',
                                    repeatDelay: 0.8
                                  }}
                                />
                              </motion.div>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Production Projects */}
            {activeTab === 'production' && (
              <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
                {productionProjects.map((project, index) => (
                  <motion.div
                    key={project.name}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.03, y: -10 }}
                    className={`group relative p-8 rounded-3xl overflow-hidden ${theme.card.base} ${theme.card.hover} backdrop-blur-2xl shadow-2xl`}
                  >
                    <motion.div
                      className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br ${project.gradient}/10`}
                    />

                    <div className="relative z-10">
                      <div className="flex items-start justify-between mb-6">
                        <img
                          src={project.logo}
                          alt={project.name}
                          className="h-16 object-contain"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                        <motion.span
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="px-4 py-2 rounded-xl text-sm font-bold bg-gradient-to-r from-emerald-500 to-teal-500 text-white"
                        >
                          Live
                        </motion.span>
                      </div>

                      <h3 className={`text-3xl font-black mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {project.name}
                      </h3>
                      <p className={`text-lg mb-6 leading-relaxed ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>
                        {project.description}
                      </p>

                      {project.features && (
                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.features.map((feature, idx) => (
                            <span
                              key={idx}
                              className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                                isDark
                                  ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                                  : 'bg-indigo-50 text-indigo-600 border border-indigo-200'
                              }`}
                            >
                              {feature}
                            </span>
                          ))}
                        </div>
                      )}

                      <motion.a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
                      >
                        <span>Launch App</span>
                        <ExternalLink className="w-5 h-5" />
                      </motion.a>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Under Production Projects */}
            {activeTab === 'under-production' && (
              <div className="grid md:grid-cols-2 gap-8">
                {underProductionProjects.map((project, index) => (
                  <motion.div
                    key={project.name}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.03, y: -10 }}
                    className={`group relative p-8 rounded-3xl overflow-hidden ${theme.card.base} ${theme.card.hover} backdrop-blur-2xl shadow-2xl`}
                  >
                    <motion.div
                      className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br ${project.gradient}/10`}
                    />

                    <div className="relative z-10">
                      <div className="flex items-start justify-between mb-6">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                          className={`p-3 rounded-xl bg-gradient-to-br ${project.gradient}`}
                        >
                          <Loader className="w-6 h-6 text-white" />
                        </motion.div>
                        <div className="text-right">
                          <div className={`text-xs font-semibold mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                            ETA: {project.eta}
                          </div>
                          <span className={`px-3 py-1 rounded-lg text-xs font-bold ${
                            isDark
                              ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                              : 'bg-purple-50 text-purple-600 border border-purple-200'
                          }`}>
                            {project.status}
                          </span>
                        </div>
                      </div>

                      <h3 className={`text-3xl font-black mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {project.name}
                      </h3>
                      <p className={`text-lg mb-6 leading-relaxed ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>
                        {project.description}
                      </p>

                      {project.features && (
                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.features.map((feature, idx) => (
                            <span
                              key={idx}
                              className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                                isDark
                                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                                  : 'bg-purple-50 text-purple-600 border border-purple-200'
                              }`}
                            >
                              {feature}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className={`text-sm font-semibold ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
                            Development Progress
                          </span>
                          <span className={`text-lg font-black bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent`}>
                            {project.progress}%
                          </span>
                        </div>
                        <div className={`h-3 overflow-hidden relative ${
                          isDark ? 'bg-white/10' : 'bg-slate-200'
                        }`}>
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${project.progress}%` }}
                            transition={{ duration: 1.5, ease: 'easeOut' }}
                            className={`h-full bg-gradient-to-r ${project.gradient} relative overflow-hidden`}
                          >
                            <motion.div
                              className="absolute inset-y-0 w-3/4 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                              animate={{ 
                                x: ['-100%', '200%']
                              }}
                              transition={{ 
                                duration: 2.5, 
                                repeat: Infinity, 
                                ease: 'linear',
                                repeatDelay: 0.8
                              }}
                            />
                          </motion.div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Idea Projects */}
            {activeTab === 'ideas' && (
              <div className="grid md:grid-cols-3 gap-8">
                {ideaProjects.map((project, index) => (
                  <motion.div
                    key={project.name}
                    initial={{ opacity: 0, y: 30, rotateY: -20 }}
                    animate={{ opacity: 1, y: 0, rotateY: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -10, rotateY: 5 }}
                    className={`group relative p-8 rounded-3xl overflow-hidden ${theme.card.base} ${theme.card.hover} backdrop-blur-2xl shadow-2xl`}
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <motion.div
                      className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br ${project.gradient}/10`}
                    />

                    {/* Stage Badge - With Animation */}
                    <div className="absolute top-4 right-4 z-20">
                      <motion.div
                        animate={{ rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold shadow-sm whitespace-nowrap ${
                          isDark
                            ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                            : 'bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 border border-indigo-200'
                        }`}
                      >
                        {project.stage}
                      </motion.div>
                    </div>

                    <div className="relative z-10">
                      <div className="text-6xl mb-6">{project.icon}</div>
                      
                      <h3 className={`text-2xl font-black mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {project.name}
                      </h3>
                      <p className={`text-sm mb-6 leading-relaxed ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
                        {project.description}
                      </p>

                      <div className="flex items-center justify-between">
                        <span className={`text-xs font-semibold ${isDark ? 'text-gray-500' : 'text-slate-500'}`}>
                          Potential Impact
                        </span>
                        <span className={`px-3 py-1 rounded-lg text-xs font-bold bg-gradient-to-r ${project.gradient} text-white`}>
                          {project.potential}
                        </span>
                      </div>
                    </div>

                    {/* Corner accent */}
                    <div className={`absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl ${project.gradient} opacity-10 blur-2xl`} />
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
