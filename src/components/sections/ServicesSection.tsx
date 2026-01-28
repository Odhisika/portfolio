
import React, { useState, useEffect } from 'react'
import { motion, useAnimation, useInView } from 'framer-motion'
import { Github, Linkedin, Mail, Code, Smartphone, TrendingUp, BarChart3, ExternalLink, ChevronRight, Zap, Globe, Database, Shield, Star, ArrowRight } from 'lucide-react'
import GlassCard from '@/components/ui/GlassCard'
import AnimatedBackground from '@/components/ui/AnimatedBackground'



// Modern Services Section
export default function ServiceSection() {
  const services = [
    {
      icon: Code,
      title: "Full-Stack Development",
      description: "Enterprise-grade web applications with modern architectures, microservices, and cloud-native solutions.",
      features: ["React/Next.js", "Node.js/Python", "Cloud Deployment", "CI/CD Pipeline"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Smartphone,
      title: "Mobile Engineering",
      description: "Cross-platform mobile applications using React Native and Flutter with native performance.",
      features: ["React Native", "Flutter", "Native APIs", "App Store Deploy"],
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: TrendingUp,
      title: "Trading Systems",
      description: "Algorithmic trading platforms with real-time data processing and risk management systems.",
      features: ["Algorithm Design", "Risk Management", "Real-time Data", "Portfolio Analytics"],
      color: "from-emerald-500 to-teal-500"
    },
    {
      icon: BarChart3,
      title: "FinTech Solutions",
      description: "Financial technology platforms with payment processing, compliance, and advanced analytics.",
      features: ["Payment Systems", "Compliance", "Analytics", "Security"],
      color: "from-orange-500 to-red-500"
    }
  ]

  return (
    <section id="services" className="relative py-32 px-4 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 overflow-hidden">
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
            className="inline-flex items-center gap-2 bg-purple-500/20 border border-purple-500/30 rounded-full px-4 py-2 mb-6"
          >
            <Star className="h-4 w-4 text-purple-400" />
            <span className="text-purple-300 text-sm font-medium">Services</span>
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-purple-100 to-pink-100 bg-clip-text text-transparent">
            Premium Solutions
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Delivering enterprise-grade solutions that scale with your business needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <GlassCard className="p-8 h-full group">
                <div className="text-center">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-r ${service.color} mb-6 shadow-2xl`}
                  >
                    <service.icon className="h-10 w-10 text-white" />
                  </motion.div>

                  <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-white group-hover:to-gray-300 transition-all duration-300">
                    {service.title}
                  </h3>

                  <p className="text-slate-300 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: featureIndex * 0.1 }}
                        className="flex items-center gap-2 text-sm text-slate-400"
                      >
                        <ChevronRight className="h-4 w-4 text-blue-400" />
                        {feature}
                      </motion.div>
                    ))}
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