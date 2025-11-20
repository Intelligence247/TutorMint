"use client"

import { motion } from "framer-motion"

interface FeatureCardProps {
  icon: string
  title: string
  description: string
}

export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <motion.div
      className="p-8 bg-[#FAFAFB] rounded-[12px] border border-gray-200 hover:shadow-[0_6px_18px_rgba(16,24,40,0.08)] transition-shadow duration-300"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-[#0F1724] mb-3">{title}</h3>
      <p className="text-[#6B7280] leading-relaxed">{description}</p>
    </motion.div>
  )
}
