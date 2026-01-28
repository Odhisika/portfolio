
import React, { useState, useEffect } from 'react'
import { motion, useAnimation, useInView } from 'framer-motion'
import { Github, Linkedin, Mail, Code, Smartphone, TrendingUp, BarChart3, ExternalLink, ChevronRight, Zap, Globe, Database, Shield, Star, ArrowRight } from 'lucide-react'
import GlassCard from '@/components/ui/GlassCard'
import AnimatedBackground from '@/components/ui/AnimatedBackground'


// Modern Projects Section
export default function ProjectSection() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Enterprise-scale e-commerce solution with microservices architecture, serving 1M+ users with 99.9% uptime.",
      tech: ["React", "Node.js", "MongoDB", "AWS", "Docker", "Kubernetes"],
      github: "https://github.com",
      live: "https://demo.com",
      image: "🛍️",
      metrics: ["1M+ Users", "99.9% Uptime", "$10M+ Revenue"]
    },
    {
      title: "Trading Dashboard",
      description: "Real-time algorithmic trading platform with advanced analytics and risk management systems.",
      tech: ["Next.js", "Python", "PostgreSQL", "Redis", "WebSocket", "TensorFlow"],
      github: "https://github.com",
      live: "https://demo.com",
      image: "📊",
      metrics: ["Sub-ms Latency", "24/7 Trading", "AI-Powered"]
    },
    {
      title: "Mobile Banking App",
      description: "Secure mobile banking application with biometric authentication and blockchain integration.",
      tech: ["React Native", "Node.js", "MongoDB", "Blockchain", "Biometrics"],
      github: "https://github.com",
      live: "https://demo.com",
      image: "🏦",
      metrics: ["Bank-Grade Security", "500K+ Downloads", "Multi-Platform"]
    },
    {
      title: "AI Analytics Platform",
      description: "Machine learning platform for predictive analytics with real-time data processing capabilities.",
      tech: ["Python", "TensorFlow", "React", "FastAPI", "Docker", "ML"],
      github: "https://github.com",
      live: "https://demo.com",
      image: "🤖",
      metrics: ["99% Accuracy", "Real-time ML", "Scalable"]
    }
  ]

  return (
    <section id="projects" className="relative py-32 px-4 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      <AnimatedBackground />

      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-green-500/20 border border-green-500/30 rounded-full px-4 py-2 mb-6"
          >
            <Code className="h-4 w-4 text-green-400" />
            <span className="text-green-300 text-sm font-medium">Portfolio</span>
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-green-100 to-emerald-100 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Showcase of enterprise-grade solutions that have transformed businesses
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <GlassCard className="overflow-hidden group">
                <div className="relative h-64 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                  <span className="text-6xl group-hover:scale-110 transition-transform duration-300">
                    {project.image}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-white group-hover:to-gray-300 transition-all duration-300">
                    {project.title}
                  </h3>

                  <p className="text-slate-300 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-sm text-white hover:bg-white/20 transition-colors duration-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {project.metrics.map((metric, metricIndex) => (
                      <div key={metricIndex} className="text-center">
                        <div className="text-lg font-bold text-white">{metric}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <motion.a
                      href={project.github}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors duration-200"
                    >
                      <Github className="h-5 w-5" />
                      <span className="font-medium">Code</span>
                    </motion.a>
                    <motion.a
                      href={project.live}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors duration-200"
                    >
                      <ExternalLink className="h-5 w-5" />
                      <span className="font-medium">Live Demo</span>
                    </motion.a>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}