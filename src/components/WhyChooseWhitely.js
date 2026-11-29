'use client'

import { motion } from 'framer-motion'
import CurvedUnderline from './CurvedUnderline'
import { 
  TrendingUp, 
  CheckCircle2, 
  Heart, 
  ShieldCheck, 
  Stethoscope,
  Sparkles 
} from 'lucide-react'

export default function WhyChooseWhitely() {
  const points = [
    {
      icon: Stethoscope,
      title: 'Doctor Prescribed & Dermatologist Approved',
      description: 'Formulated with clinical-grade standards so your skin receives genuine, doctor-trusted care.',
    },
    {
      icon: TrendingUp,
      title: 'Results First. Always.',
      description: 'Because your trust deserves more than promises — visible transformation you can see and feel.',
    },
    {
      icon: CheckCircle2,
      title: 'Premium Quality. Fair Prices',
      description: 'Because high-potency, luxury skincare should be accessible without compromise.',
    },
    {
      icon: Heart,
      title: 'Loved Once. Chosen Again',
      description: 'Because your everyday skin experience matters more than any advertising.',
    },
    {
      icon: ShieldCheck,
      title: 'Tested With Care & Responsibility',
      description: '100% cruelty-free, paraben-free, non-comedogenic, and safe for every skin type.',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  }

  return (
    <section className="w-full bg-[#1E1E24] text-white py-12 sm:py-16 relative overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Heading (Matching Image 1) */}
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-sans text-white tracking-tight">
            Why Customers Switch to Whitely
          </h2>
          <CurvedUnderline className="w-32 sm:w-44 h-3 mx-auto mt-2 text-[#B799F5]" />
        </div>

        {/* Feature Cards Stack (Matching Image 1) */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-3 sm:space-y-4"
        >
          {points.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="bg-white text-gray-900 rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-md transition-all duration-300 flex items-center gap-4 border border-gray-100 group"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-900 shrink-0 group-hover:bg-black group-hover:text-white transition-colors duration-300">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 stroke-[1.8]" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm sm:text-base font-bold text-gray-900 font-sans tracking-tight leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-gray-500 font-sans mt-0.5 leading-snug">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
