'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useWhatsApp } from '../hooks/useWhatsApp'

export default function ProductHero() {
  const { openWhatsAppModal } = useWhatsApp()
  const [currentPage, setCurrentPage] = useState(0)
  
  // Using images from public folder
  const images = [
    '/beauty-cream-new.jpeg',
    '/handlotion-new.jpeg',
    '/lipbalm-new.jpeg',
    '/sunscreen-new1.jpeg'
  ]

  const titles = [
    "Discover Your Natural Glow",
    "Nourish Your Hands Deeply",
    "Revive Your Soft Lips",
    "Protect With Broad Spectrum"
  ]

  const totalPages = images.length

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentPage((prev) => (prev + 1) % totalPages)
    }, 6000)
    return () => clearInterval(timer)
  }, [totalPages])

  return (
    <div className="relative w-full h-[70vh] min-h-[500px] sm:h-[85vh] sm:min-h-[600px] overflow-hidden bg-brand-soft flex items-center">
      <AnimatePresence initial={false}>
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={images[currentPage]}
            alt="Whitely Premium Skincare"
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority
          />
        </motion.div>
      </AnimatePresence>

      {/* Gradient Scrim */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-brand-ink/80 via-brand-ink/40 to-transparent sm:via-brand-ink/30" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-brand-ink/60 via-transparent to-transparent sm:hidden" />

      {/* Content */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full relative z-20 h-full flex flex-col justify-center pb-12 sm:pt-0 sm:pb-0">
        <div className="w-full sm:w-2/3 lg:w-1/2 max-w-lg flex flex-col items-start gap-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center px-3 py-1.5 bg-brand-base/10 backdrop-blur-md border border-brand-base/20 rounded-sm"
          >
            <span className="text-[10px] sm:text-xs font-bold tracking-widest text-brand-base uppercase font-sans">
              100% Natural Ingredients
            </span>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.h1
              key={`title-${currentPage}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="text-4xl sm:text-4xl lg:text-5xl font-serif text-brand-base leading-[1.15]"
            >
              {titles[currentPage]}
            </motion.h1>
          </AnimatePresence>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-lg text-brand-base/90 max-w-sm font-sans leading-relaxed drop-shadow-sm"
          >
            Experience the luxury of premium, nature-infused skincare designed to rejuvenate, protect, and illuminate your skin.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-col gap-2 py-2"
          >
            <div className="flex items-center text-brand-base/90 text-xs sm:text-sm font-sans">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              Over 10,000+ Happy Customers
            </div>
            <div className="flex items-center text-brand-base/90 text-xs sm:text-sm font-sans">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              Dermatologist Approved & Doctor Prescribed
            </div>
            <div className="flex items-center text-brand-base/90 text-xs sm:text-sm font-sans">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              Clinically Tested & Barrier Safe
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="pt-4 flex flex-wrap gap-3"
          >
            <button
              onClick={() => openWhatsAppModal('Hi Whitely! I would like to order from the Whitely skincare collection. Please assist me with product details.')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-bold tracking-wider text-brand-base transition-all duration-300 bg-brand-deep hover:bg-brand-ink rounded-xl shadow-md hover:shadow-lg active:scale-95 cursor-pointer border border-white/20"
            >
              <svg className="w-4 h-4 text-[#25D366] fill-current" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              <span>Buy Now</span>
            </button>
            <a
              href="#our-products"
              className="inline-flex items-center justify-center px-5 py-3.5 text-xs sm:text-sm font-bold tracking-wider text-brand-base transition-colors duration-300 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-xl border border-white/30"
            >
              Explore Collection
            </a>
          </motion.div>
        </div>
      </div>

      {/* Carousel Progress Indicators */}
      <div className="absolute bottom-8 left-5 sm:left-auto sm:right-8 z-30 flex space-x-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(index)}
            className={`h-1 transition-all duration-500 rounded-none ${
              currentPage === index 
                ? 'w-12 bg-brand-base' 
                : 'w-4 bg-brand-base/30 hover:bg-brand-base/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
