"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { TutorMintLogoText } from "@/components/landing/logo"

export default function Navigation() {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="hover:opacity-80 transition-opacity">
          <TutorMintLogoText />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-[#6B7280] hover:text-[#0F1724] transition-colors duration-200">
            Features
          </Link>
          <Link href="#how-it-works" className="text-[#6B7280] hover:text-[#0F1724] transition-colors duration-200">
            How it works
          </Link>
          <Link href="#tutors" className="text-[#6B7280] hover:text-[#0F1724] transition-colors duration-200">
            Tutors
          </Link>
        </div>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button className="bg-[#0077D1] hover:bg-[#005EA8] text-white font-semibold h-10 rounded-[12px] transition-all duration-150">
            Get Started
          </Button>
        </motion.div>
      </div>
    </nav>
  )
}
