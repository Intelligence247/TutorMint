"use client"

import { motion } from "framer-motion"

interface StepsCardProps {
  step: number
  title: string
  description: string
}

export default function StepsCard({ step, title, description }: StepsCardProps) {
  return (
    <motion.div
      className="relative p-8 bg-white border-2 border-[#0077D1] rounded-[12px] shadow-[0_6px_18px_rgba(16,24,40,0.08)]"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <div className="absolute -top-6 -left-6 w-12 h-12 bg-[#0077D1] text-white font-bold text-lg rounded-full flex items-center justify-center">
        {step}
      </div>
      <h3 className="text-xl font-semibold text-[#0F1724] mb-3 mt-2">{title}</h3>
      <p className="text-[#6B7280] leading-relaxed">{description}</p>
    </motion.div>
  )
}
