"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

interface TutorCardProps {
  tutor: {
    id: number
    name: string
    skill: string
    rating: number
    price: number
    image: string
    imageAlt: string
  }
}

export default function TutorCard({ tutor }: TutorCardProps) {
  return (
    <motion.div
      className="p-6 bg-white rounded-[12px] border border-gray-200 shadow-[0_6px_18px_rgba(16,24,40,0.08)] overflow-hidden group"
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <motion.div
        className="relative h-48 mb-4 rounded-[12px] overflow-hidden"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
      >
        <Image
          src={tutor.image || "/placeholder-user.jpg"}
          alt={tutor.imageAlt}
          fill
          className="object-cover group-hover:brightness-110 transition-all duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </motion.div>
      <h3 className="text-lg font-semibold text-[#0F1724] mb-2">{tutor.name}</h3>
      <p className="text-[#6B7280] text-sm mb-4">{tutor.skill}</p>

      <div className="flex items-center justify-between mb-6">
        <motion.div
          className="flex items-center gap-1"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.2 }}
        >
          <span className="text-yellow-400">★</span>
          <span className="text-sm font-semibold text-[#0F1724]">{tutor.rating}</span>
        </motion.div>
        <motion.span
          className="text-lg font-bold text-[#FF8600]"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
          {tutor.price} cUSD
        </motion.span>
      </div>

      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Button className="w-full bg-[#0077D1] hover:bg-[#005EA8] text-white font-semibold h-10 rounded-[12px] transition-all duration-150">
          Book Session
        </Button>
      </motion.div>
    </motion.div>
  )
}
