import React, { useState } from 'react';
import { motion, Variants } from 'framer-motion';
import { Github, Linkedin, Code, Smartphone, TrendingUp, Database, Shield, Globe, Zap } from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';
import AnimatedBackground from '@/components/ui/AnimatedBackground';

// Define the variants with explicit typing
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.42, 0, 0.58, 1], // Cubic-bezier easing function
    },
  },
};

export default function AboutSection() {
  const [activeSkill, setActiveSkill] = useState(0);

  const skills = [
    { name: 'Frontend', icon: Code, level: 95, color: 'from-blue-500 to-cyan-500' },
    { name: 'Backend', icon: Database, level: 90, color: 'from-green-500 to-emerald-500' },
    { name: 'Mobile', icon: Smartphone, level: 85, color: 'from-purple-500 to-pink-500' },
    { name: 'Trading', icon: TrendingUp, level: 88, color: 'from-orange-500 to-red-500' },
    { name: 'Security', icon: Shield, level: 82, color: 'from-indigo-500 to-purple-500' },
    { name: 'DevOps', icon: Globe, level: 78, color: 'from-teal-500 to-blue-500' },
  ];

  return (
    <section id="about" className="relative py-32 px-4 bg-gradient-to-br from-slate-800 via-slate-700 to-slate-800 overflow-hidden">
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
            className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-500/30 rounded-full px-4 py-2 mb-6"
          >
            <Zap className="h-4 w-4 text-blue-400" />
            <span className="text-blue-300 text-sm font-medium">About Me</span>
          </motion.div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent">
            Engineering Excellence
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Architecting the future through code, combining cutting-edge development with strategic trading insights
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-8"
          >
            <GlassCard className="p-8">
              <motion.div variants={itemVariants}>
                <h3 className="text-3xl font-bold mb-6 text-white">My Journey</h3>
                <div className="space-y-4">
                  <p className="text-slate-300 leading-relaxed">
                    With over 5 years of experience architecting scalable solutions, I've led teams at enterprise-level organizations, delivering mission-critical applications that serve millions of users worldwide.
                  </p>
                  <p className="text-slate-300 leading-relaxed">
                    My expertise spans full-stack development, cloud infrastructure, and algorithmic trading systems. I've successfully managed portfolios worth over $2M while building robust fintech platforms.
                  </p>
                </div>
              </motion.div>
            </GlassCard>

            <motion.div variants={itemVariants} className="flex gap-4">
              <motion.a
                href="https://github.com"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-3 bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 text-white px-6 py-3 rounded-xl transition-all duration-300 border border-gray-700"
              >
                <Github className="h-5 w-5" />
                <span className="font-medium">GitHub</span>
              </motion.a>
              <motion.a
                href="https://linkedin.com"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white px-6 py-3 rounded-xl transition-all duration-300"
              >
                <Linkedin className="h-5 w-5" />
                <span className="font-medium">LinkedIn</span>
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <GlassCard className="p-8">
              <h3 className="text-2xl font-bold mb-8 text-white">Technical Expertise</h3>
              <div className="grid grid-cols-2 gap-4">
                {skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ scale: 1.05 }}
                    onHoverStart={() => setActiveSkill(index)}
                    className="p-4 bg-white/5 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`p-2 rounded-lg bg-gradient-to-r ${skill.color}`}>
                        <skill.icon className="h-5 w-5 text-white" />
                      </div>
                      <span className="font-semibold text-white">{skill.name}</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <motion.div
                        className={`h-2 rounded-full bg-gradient-to-r ${skill.color}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                      />
                    </div>
                    <div className="text-right mt-2">
                      <span className="text-sm text-slate-300">{skill.level}%</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}