"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Zap, TrendingUp } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-cyan-50" />
        <div className="absolute inset-0 bg-[url('/images/hero/hero-bg.jpg')] opacity-10 bg-cover bg-center" />
        
        {/* Animated gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000" />
      </div>

      {/* Content */}
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center bg-gradient-to-r from-blue-50 to-cyan-50 rounded-full px-4 py-2 mb-8"
            >
              <Sparkles className="w-4 h-4 text-blue-600 mr-2" />
              <span className="text-sm font-semibold text-blue-700">
                Infrastructure for Growth in a Digital-First Economy
              </span>
            </motion.div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              <span className="block text-gray-900">We Build Your</span>
              <span className="gradient-text">Technical Foundation</span>
              <span className="block text-gray-900">For Scalable Growth</span>
            </h1>

            {/* Description */}
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              E-Tech Softwares develops custom solutions that transform operational 
              efficiency through intelligent automation, seamless integration, and 
              advanced AI/BI frameworks. We don't just provide code—we provide the 
              infrastructure for growth.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-8 py-4 rounded-xl font-semibold text-lg flex items-center justify-center hover:shadow-xl transition-all duration-300"
              >
                Start Your Digital Transformation
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              
              <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg hover:border-blue-500 hover:text-blue-600 transition-all duration-300">
                View Case Studies
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: Zap, value: "40%", label: "Avg. Efficiency Gain" },
                { icon: TrendingUp, value: "99%", label: "Client Satisfaction" },
                { value: "24/7", label: "Support Available" },
                { value: "50+", label: "Successful Projects" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="text-center p-4 bg-white rounded-xl shadow-sm border border-gray-100"
                >
                  {stat.icon && (
                    <stat.icon className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  )}
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            {/* Main Visual Container */}
            <div className="relative bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 shadow-2xl border border-gray-100">
              {/* Dashboard Mockup */}
              <div className="space-y-4">
                {/* Top Bar */}
                <div className="flex items-center justify-between">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  </div>
                  <div className="text-sm font-medium text-gray-600">AI Analytics Dashboard</div>
                </div>

                {/* Dashboard Content */}
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { color: "bg-blue-500", height: "h-24" },
                    { color: "bg-cyan-500", height: "h-32" },
                    { color: "bg-indigo-500", height: "h-20" },
                    { color: "bg-blue-400", height: "h-28" },
                  ].map((bar, index) => (
                    <div key={index} className="space-y-2">
                      <div className={`${bar.color} ${bar.height} rounded-lg animate-pulse`}></div>
                      <div className="h-2 bg-gray-200 rounded-full"></div>
                    </div>
                  ))}
                </div>

                {/* Integration Nodes */}
                <div className="flex justify-center space-x-8 pt-8">
                  {["AI", "BI", "Cloud", "API"].map((tech) => (
                    <div key={tech} className="text-center">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full mx-auto mb-2 flex items-center justify-center text-white font-bold">
                        {tech}
                      </div>
                      <div className="text-xs font-medium text-gray-600">{tech}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-4 -right-4 bg-white p-4 rounded-xl shadow-lg border border-gray-100"
            >
              <div className="text-2xl font-bold text-blue-600">+40%</div>
              <div className="text-xs text-gray-600">Productivity</div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-4 -left-4 bg-white p-4 rounded-xl shadow-lg border border-gray-100"
            >
              <div className="text-2xl font-bold text-cyan-600">-60%</div>
              <div className="text-xs text-gray-600">Cost Reduction</div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="text-gray-400 text-sm">Scroll to explore</div>
        <div className="w-6 h-10 border-2 border-gray-300 rounded-full mx-auto mt-2 flex justify-center">
          <div className="w-1 h-3 bg-gray-400 rounded-full mt-2"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;