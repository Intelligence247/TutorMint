"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import EnhancedFeatureCard from "@/components/landing/enhanced-feature-card"
import TutorCard from "@/components/landing/tutor-card"
import Navigation from "@/components/landing/navigation"
import Footer from "@/components/landing/footer"
import {
  MobileWalletIllustration,
  TutoringSessionIllustration,
  DirectPaymentIllustration,
  StepNumberIllustration,
  HeroFloatingElementsIllustration,
  CommunityIllustration,
  SecurityIllustration,
  GlobalReachIllustration,
} from "@/components/landing/svg-illustrations"

/**
 * TutorMint Landing Page
 *
 * Setup Instructions:
 * 1. npm install framer-motion
 * 2. npm run dev
 * 3. Visit http://localhost:3000
 */

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
}

const floatingVariants = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 4,
      repeat: Number.POSITIVE_INFINITY,
      ease: "easeInOut",
    },
  },
}

const benefitCardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

export default function Home() {
  const tutors = [
    {
      id: 1,
      name: "Jane Okafor",
      skill: "Web Development",
      rating: 4.9,
      price: 8,
      image: "/placeholder-user.jpg",
      imageAlt: "Portrait photo: female tutor, mid 30s, friendly smile, professional headshot.",
    },
    {
      id: 2,
      name: "Omar Ahmed",
      skill: "Data Science",
      rating: 4.8,
      price: 10,
      image: "/placeholder-user.jpg",
      imageAlt: "Portrait photo: male tutor, late 20s, casual smart, headshot.",
    },
    {
      id: 3,
      name: "Ada Ekpere",
      skill: "UX Design",
      rating: 4.9,
      price: 7,
      image: "/placeholder-user.jpg",
      imageAlt: "Portrait photo: female tutor, early 30s, close-up friendly headshot.",
    },
  ]

  return (
    <div className="min-h-screen bg-[#FAFAFB]">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section className="px-4 py-12 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          className="grid grid-cols-1 gap-12 items-center lg:grid-cols-2"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left Content */}
          <motion.div className="space-y-8" variants={itemVariants}>
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0F1724] leading-tight text-balance">
                TutorMint — Pay for skills, learn instantly
              </h1>
              <p className="text-lg sm:text-xl text-[#6B7280] max-w-lg leading-relaxed text-balance">
                Book micro tutoring sessions and pay tutors directly with cUSD via MiniPay. Fast, affordable,
                mobile-first.
              </p>
              <p className="text-base sm:text-lg text-[#0077D1] font-medium max-w-lg leading-relaxed">
                ⚡ Pay instantly with MiniPay — No bank account needed, works on any smartphone
              </p>
            </div>

            {/* CTA Buttons */}
            <motion.div className="flex flex-col sm:flex-row gap-4" variants={itemVariants}>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  size="lg"
                  className="bg-[#0077D1] hover:bg-[#005EA8] text-white font-semibold h-12 rounded-[12px] transition-all duration-150"
                >
                  Get Started — Book a Tutor
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-[#0077D1] text-[#0077D1] hover:bg-[#0077D1] hover:text-white font-semibold h-12 rounded-[12px] transition-all duration-150 bg-transparent"
                >
                  How it works
                </Button>
              </motion.div>
            </motion.div>

            {/* Trust Line */}
            <motion.div
              className="flex flex-wrap items-center gap-6 text-sm text-[#6B7280] pt-4"
              variants={itemVariants}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#16A34A] rounded-full"></div>
                <span>Secure payments</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#16A34A] rounded-full"></div>
                <span>Low fees</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#16A34A] rounded-full"></div>
                <span>Phone wallets</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right SVG Illustration with floating animation */}
          <motion.div variants={itemVariants} className="relative h-96 lg:h-full min-h-96">
            <motion.div
              className="w-full h-full flex items-center justify-center"
              variants={floatingVariants}
              animate="animate"
            >
              <div className="w-4/5 h-4/5 max-w-sm">
                <MobileWalletIllustration />
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section with enhanced background */}
      <section className="px-4 py-20 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <HeroFloatingElementsIllustration />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            className="text-center mb-16 space-y-4"
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F1724] text-balance">Why TutorMint</h2>
            <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
              Designed for learners and tutors in emerging markets
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <EnhancedFeatureCard
              icon={<MobileWalletIllustration />}
              title="Mobile-first payments"
              description="Pay tutors instantly using MiniPay and cUSD. Low-fee, phone-number wallets."
            />
            <EnhancedFeatureCard
              icon={<TutoringSessionIllustration />}
              title="On-demand tutoring"
              description="Book short, focused sessions with vetted tutors across skills."
            />
            <EnhancedFeatureCard
              icon={<DirectPaymentIllustration />}
              title="Transparent earnings"
              description="Tutors receive payments directly. Track lessons and payouts in-app."
            />
          </motion.div>
        </div>
      </section>

      {/* How It Works Section with SVG Illustrations */}
      <section className="px-4 py-20 sm:px-6 lg:px-8 bg-[#FAFAFB]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16 space-y-4"
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F1724] text-balance">How it works</h2>
            <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">Three simple steps to start learning</p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Step 1 */}
            <motion.div className="relative" variants={itemVariants}>
              <div className="mb-6 h-32 flex items-center justify-center">
                <div className="w-24 h-24">
                  <MobileWalletIllustration />
                </div>
              </div>
              <div className="p-6 bg-white rounded-[12px] border border-gray-100 shadow-sm">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8">
                  <StepNumberIllustration step={1} />
                </div>
                <h3 className="text-lg font-semibold text-[#0F1724] mb-2 mt-2">Create account & link MiniPay</h3>
                <p className="text-[#6B7280] text-sm leading-relaxed">
                  Sign up with your phone and link your MiniPay wallet.
                </p>
              </div>
            </motion.div>

            {/* Step 2 */}
            <motion.div className="relative" variants={itemVariants}>
              <div className="mb-6 h-32 flex items-center justify-center">
                <div className="w-24 h-24">
                  <TutoringSessionIllustration />
                </div>
              </div>
              <div className="p-6 bg-white rounded-[12px] border border-gray-100 shadow-sm">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8">
                  <StepNumberIllustration step={2} />
                </div>
                <h3 className="text-lg font-semibold text-[#0F1724] mb-2 mt-2">Book a lesson</h3>
                <p className="text-[#6B7280] text-sm leading-relaxed">
                  Choose a tutor, book a slot, confirm the price in cUSD.
                </p>
              </div>
            </motion.div>

            {/* Step 3 */}
            <motion.div className="relative" variants={itemVariants}>
              <div className="mb-6 h-32 flex items-center justify-center">
                <div className="w-24 h-24">
                  <DirectPaymentIllustration />
                </div>
              </div>
              <div className="p-6 bg-white rounded-[12px] border border-gray-100 shadow-sm">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8">
                  <StepNumberIllustration step={3} />
                </div>
                <h3 className="text-lg font-semibold text-[#0F1724] mb-2 mt-2">Pay via MiniPay & learn</h3>
                <p className="text-[#6B7280] text-sm leading-relaxed">
                  Open MiniPay, confirm transfer, complete lesson, rate your tutor.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section with SVG Illustrations */}
      <section className="px-4 py-20 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16 space-y-4"
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F1724] text-balance">Why Trust TutorMint</h2>
            <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">Built for reliability and community</p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Security card */}
            <motion.div
              className="relative bg-gradient-to-br from-blue-50 to-white p-8 rounded-[12px] border border-gray-100 hover:border-[#0077D1] hover:shadow-lg transition-all duration-300"
              variants={benefitCardVariants}
              whileHover={{ y: -4, scale: 1.02 }}
            >
              <div className="h-32 mb-6 flex items-center justify-center">
                <div className="w-28 h-28">
                  <SecurityIllustration />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-[#0F1724] mb-2">Secure & Verified</h3>
              <p className="text-[#6B7280] text-sm leading-relaxed">
                All transactions secured by blockchain technology. Vetted tutors with verified credentials.
              </p>
            </motion.div>

            {/* Community card */}
            <motion.div
              className="relative bg-gradient-to-br from-blue-50 to-white p-8 rounded-[12px] border border-gray-100 hover:border-[#FF8600] hover:shadow-lg transition-all duration-300"
              variants={benefitCardVariants}
              whileHover={{ y: -4, scale: 1.02 }}
            >
              <div className="h-32 mb-6 flex items-center justify-center">
                <div className="w-28 h-28">
                  <CommunityIllustration />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-[#0F1724] mb-2">Active Community</h3>
              <p className="text-[#6B7280] text-sm leading-relaxed">
                Join thousands of learners and tutors. Share experiences, get support, grow together.
              </p>
            </motion.div>

            {/* Global Reach card */}
            <motion.div
              className="relative bg-gradient-to-br from-blue-50 to-white p-8 rounded-[12px] border border-gray-100 hover:border-[#16A34A] hover:shadow-lg transition-all duration-300"
              variants={benefitCardVariants}
              whileHover={{ y: -4, scale: 1.02 }}
            >
              <div className="h-32 mb-6 flex items-center justify-center">
                <div className="w-28 h-28">
                  <GlobalReachIllustration />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-[#0F1724] mb-2">Global Reach</h3>
              <p className="text-[#6B7280] text-sm leading-relaxed">
                Available in emerging markets. Connect with tutors and learners worldwide.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="px-4 py-12 sm:px-6 lg:px-8 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center"
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="text-base sm:text-lg text-[#6B7280]">
              <span className="font-semibold text-[#0F1724]">2,500+</span> learners •{" "}
              <span className="font-semibold text-[#0F1724]">180+</span> tutors •{" "}
              <span className="font-semibold text-[#0F1724]">4.8★</span> average rating
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tutors Showcase Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8 bg-[#FAFAFB]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16 space-y-4"
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F1724] text-balance">Featured Tutors</h2>
            <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">Browse expert tutors ready to help you learn</p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {tutors.map((tutor) => (
              <TutorCard key={tutor.id} tutor={tutor} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Callout Section */}
      <section className="px-4 py-16 sm:px-6 lg:px-8 bg-gradient-to-r from-[#0077D1] to-[#005EA8]">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <motion.div variants={itemVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <h3 className="text-3xl sm:text-4xl font-bold text-white text-balance">Affordable micro-tutoring</h3>
            <p className="text-lg text-blue-100 max-w-2xl mx-auto mt-4">
              From 5 cUSD for 30 minutes. Low fees thanks to blockchain technology. No hidden charges.
            </p>
          </motion.div>
          <motion.div variants={itemVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                size="lg"
                className="bg-white text-[#0077D1] hover:bg-gray-100 font-semibold h-12 rounded-[12px] transition-all duration-150"
              >
                Browse Tutors Now
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
