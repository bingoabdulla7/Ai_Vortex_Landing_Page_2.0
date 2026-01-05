// pages/About.jsx
// Complete About page with Apple-style replacement sticky card scroll effect

import { motion } from "framer-motion";
import { useTheme } from "../theme/ThemeProvider";
import StackedScrollCards from "./StackedScrollCards";
import {
  Code2,
  Cloud,
  Workflow,
  Shield,
  Users,
  Award,
  TrendingUp,
  Zap,
} from "lucide-react";
import aiSolutionImg from "../assets/ai_solution.jpg";
import aiAutomationImg from "../assets/ai_automation.png";
import aiCloudImg from "../assets/ai_cloud.jpg";
import aiSecurityImg from "../assets/ai_security.jpg";

const features = [
  {
    icon: Code2,
    title: "AI-Powered Solutions",
    description:
      "Cutting-edge artificial intelligence and machine learning solutions tailored to your business needs.",
    gradient: "from-blue-500 to-cyan-500",
    image: aiSolutionImg,
  },
  {
    icon: Cloud,
    title: "Cloud Architecture",
    description:
      "Scalable, secure, and reliable cloud infrastructure designed for enterprise-grade performance.",
    gradient: "from-purple-500 to-pink-500",
    image: aiCloudImg,
  },
  {
    icon: Workflow,
    title: "Business Automation",
    description:
      "Streamline operations with intelligent automation that adapts and learns from your workflows.",
    gradient: "from-emerald-500 to-teal-500",
    image: aiAutomationImg,
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "Bank-grade security protocols ensuring your data and operations remain protected at all times.",
    gradient: "from-orange-500 to-red-500",
    image: aiSecurityImg,
  },
];

const stats = [
  {
    icon: Users,
    value: "50+",
    label: "Enterprise Clients",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    icon: Award,
    value: "15+",
    label: "Industry Awards",
    gradient: "from-purple-500 to-pink-600",
  },
  {
    icon: TrendingUp,
    value: "98%",
    label: "Client Satisfaction",
    gradient: "from-emerald-500 to-green-600",
  },
  {
    icon: Zap,
    value: "24/7",
    label: "Support Available",
    gradient: "from-orange-500 to-yellow-600",
  },
];

export default function About() {
  const { theme } = useTheme();
  const isDark = theme.tone === "dark" || theme.tone === "semi-dark";

  // Build card elements from features array for StackedScrollCards
  const cardElements = features.map((feature) => {
    const Icon = feature.icon;

    return (
      <div
        key={feature.title}
        className="group relative rounded-3xl overflow-hidden bg-slate-900 shadow-2xl"
        style={{ willChange: "transform" }}
      >
        {/* Subtle gradient overlay on hover */}
        <div
          className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-br ${feature.gradient} z-0`}
        />

        {/* Content Container - Split Layout */}
        <div className="relative z-10 flex flex-col md:flex-row h-auto md:h-[560px] min-h-[460px] md:min-h-[560px]">
          {/* Left Side - Content */}
          <div className="flex-1 p-6 md:p-16 flex flex-col justify-center">
            {/* Icon */}
            <div
              className={`inline-flex p-4 md:p-5 rounded-2xl bg-gradient-to-br ${feature.gradient} mb-6 md:mb-8 shadow-lg w-fit`}
            >
              <Icon className="w-8 h-8 md:w-10 md:h-10 text-white" />
            </div>

            <h3 className="text-2xl md:text-4xl font-bold mb-4 md:mb-6 text-white">
              {feature.title}
            </h3>
            <p className="text-base md:text-xl leading-relaxed text-gray-300 max-w-2xl">
              {feature.description}
            </p>
          </div>

          {/* Right Side - Image */}
          <div className="flex-1 relative overflow-hidden h-64 md:h-full w-full md:w-auto">
            <img
              src={feature.image}
              alt={feature.title}
              className="w-full h-full object-cover"
            />
            {/* Gradient overlay on image for better text contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/60 to-transparent md:hidden" />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 to-transparent md:from-transparent" />
          </div>
        </div>

        {/* Subtle border glow on hover */}
        <div
          className={`absolute -inset-[2px] rounded-3xl opacity-0 group-hover:opacity-30 transition-opacity pointer-events-none bg-gradient-to-br ${feature.gradient} blur-sm -z-10`}
        />
      </div>
    );
  });

  return (
    <section id="about" className="relative py-32">
      {/* Background */}
      <div className={`absolute inset-0 ${theme.sectionBackground}`} />

      <div className="relative z-0 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className={`inline-block px-4 py-2 rounded-full mb-6 ${
              isDark
                ? "bg-indigo-500/10 border border-indigo-500/20"
                : "bg-indigo-50 border border-indigo-200"
            }`}
          >
            <span
              className={`text-sm font-semibold ${
                isDark ? "text-indigo-300" : "text-indigo-600"
              }`}
            >
              About Infrability Solutions
            </span>
          </motion.div>

          <h2
            className={`text-5xl md:text-6xl font-black mb-6 leading-tight ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Transforming Businesses
            <span
              className={`block bg-gradient-to-r ${theme.accentGradient} bg-clip-text text-transparent leading-relaxed pb-1`}
            >
              Through Innovation
            </span>
          </h2>

          <p
            className={`text-xl max-w-3xl mx-auto leading-relaxed ${
              isDark ? "text-gray-300" : "text-slate-600"
            }`}
          >
            As a Microsoft Partner, we deliver enterprise-grade AI solutions and
            cloud architectures that empower organizations to achieve their
            digital transformation goals.
          </p>
        </motion.div>
      </div>

      {/* Apple-style Replacement Sticky Scroll Cards - Full Width */}
      <div className="relative z-0 w-full px-2 md:px-2">
        <StackedScrollCards cards={cardElements} />
      </div>

      <div className="relative z-0 max-w-7xl mx-auto px-6">
        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className={`relative p-12 rounded-3xl overflow-hidden ${theme.card.base} ${theme.card.hover} backdrop-blur-2xl shadow-2xl mt-20`}
          style={{ zIndex: 0 }}
        >
          {/* Background decoration */}
          <div className="absolute inset-0 opacity-10">
            <div
              className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl ${
                isDark ? "from-indigo-500 to-purple-500" : "from-indigo-400 to-purple-400"
              } blur-3xl`}
            />
            <div
              className={`absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr ${
                isDark ? "from-blue-500 to-cyan-500" : "from-blue-400 to-cyan-400"
              } blur-3xl`}
            />
          </div>

          <div className="relative z-0 grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="text-center"
                >
                  <motion.div
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                    className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${stat.gradient} mb-4`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </motion.div>
                  <div
                    className={`text-4xl font-black mb-2 bg-gradient-to-br ${stat.gradient} bg-clip-text text-transparent`}
                  >
                    {stat.value}
                  </div>
                  <div
                    className={`text-sm font-semibold ${
                      isDark ? "text-gray-400" : "text-slate-600"
                    }`}
                  >
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Microsoft Partner Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 text-center"
          style={{ zIndex: 0 }}
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className={`inline-flex items-center space-x-4 px-8 py-4 rounded-2xl ${theme.card.base} ${theme.card.hover} backdrop-blur-xl shadow-xl`}
            style={{ zIndex: 0 }}
          >
            <div
              className={`text-sm font-bold ${
                isDark ? "text-gray-300" : "text-slate-700"
              }`}
            >
              Proud Microsoft Partner
            </div>
            <div className="flex space-x-1">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 + i * 0.1 }}
                  className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
