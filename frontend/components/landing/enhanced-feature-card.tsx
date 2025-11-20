"use client"

import type React from "react"

import { motion } from "framer-motion"

interface EnhancedFeatureCardProps {
  icon: React.ReactNode
  title: string
  description: string
}

export default function EnhancedFeatureCard({ icon, title, description }: EnhancedFeatureCardProps) {
  return (
    <motion.div
      className="p-8 bg-white rounded-[12px] border border-gray-100 hover:shadow-[0_6px_18px_rgba(0,119,209,0.1)] transition-all duration-300"
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      {/* Icon container with gradient background */}
      <motion.div
        className="w-16 h-16 rounded-lg bg-gradient-to-br from-[#0077D1] to-[#005EA8] p-3 mb-6 flex items-center justify-center"
        whileHover={{ rotate: [0, -5, 5, -5, 0], scale: 1.1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="w-full h-full flex items-center justify-center">{icon}</div>
      </motion.div>

      <h3 className="text-xl font-semibold text-[#0F1724] mb-3">{title}</h3>
      <p className="text-[#6B7280] leading-relaxed text-sm">{description}</p>
    </motion.div>
  )
}
