// src/components/ui/GlassCard.tsx
'use client'

import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface GlassCardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

const GlassCard = ({ children, className = "", hover = true }: GlassCardProps) => {
  return (
    <motion.div
      className={`relative backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl shadow-2xl ${hover ? 'hover:shadow-3xl hover:bg-white/15' : ''} transition-all duration-300 ${className}`}
      whileHover={hover ? { y: -5, scale: 1.02 } : {}}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-2xl"></div>
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  )
}

export default GlassCard
