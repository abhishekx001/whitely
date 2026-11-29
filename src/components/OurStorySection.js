'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { useInView } from 'framer-motion'
import CurvedUnderline from './CurvedUnderline'

function AnimatedCounter({ end, duration = 1800, suffix = '', prefix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.25 })

  useEffect(() => {
    if (!isInView) return

    let startTime = null
    let animationFrameId

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)

      // Easing: easeOutExpo for a dynamic luxury acceleration and smooth settle
      const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
      setCount(Math.floor(easeOut * end))

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate)
      } else {
        setCount(end)
      }
    }

    animationFrameId = requestAnimationFrame(animate)

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId)
    }
  }, [isInView, end, duration])

  return (
    <span ref={ref}>
      {prefix}
      {count.toLocaleString('en-IN')}
      {suffix}
    </span>
  )
}

export default function OurStorySection() {
  return (
    <section className="w-full py-12 sm:py-16 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column (Matching Image 4) */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-500 font-sans mb-3 block">
              OUR STORY
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-sans text-gray-900 leading-tight">
              We are building India&apos;s most trusted <span className="italic font-serif font-normal text-brand-deep">result-first</span> face care brand.
            </h2>
            <CurvedUnderline className="w-32 sm:w-44 h-3 mt-1.5 mb-5 text-[#6B4E9E]" />

            <p className="text-xs sm:text-sm text-gray-600 font-sans leading-relaxed mb-4">
              <strong className="text-gray-900">Every Formula, Proven Before It&apos;s Promised:</strong> We don&apos;t rush a formula to market. Every Whitely product is developed around actives with real and proven benefits. We thoroughly test, check and refine until we assure it actually works. That&apos;s the only standard we work to: results you can see, backed by years of getting the science right.
            </p>

            <div className="border-l-2 border-brand-deep/40 pl-3.5 my-4">
              <p className="text-xs sm:text-sm font-bold text-gray-900 font-sans tracking-wide">
                Whitely Beauty
              </p>
              <p className="text-[11px] text-gray-500 font-sans">
                whitelybeauty.com &bull; Clinical Formulation Labs
              </p>
            </div>

            {/* Read Our Full Story Button (Matching Image 4) */}
            <a
              href="#reviews"
              className="mt-2 mb-6 px-5 py-2.5 rounded-full border border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-200 text-xs font-bold font-sans inline-flex items-center gap-1.5"
            >
              <span>Read our full story</span>
              <span>→</span>
            </a>

            {/* 4 Stat Boxes with Animated Counter running on scroll */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 w-full">
              <div className="bg-[#1E1E24] text-white rounded-2xl p-3.5 sm:p-4 text-center shadow-xs">
                <span className="text-xl sm:text-2xl font-bold block font-sans">
                  <AnimatedCounter end={10000} suffix="+" duration={1800} />
                </span>
                <span className="text-[10px] sm:text-[11px] text-gray-300 font-sans leading-tight block mt-0.5">
                  Verified Customers
                </span>
              </div>

              <div className="bg-[#1E1E24] text-white rounded-2xl p-3.5 sm:p-4 text-center shadow-xs">
                <span className="text-xl sm:text-2xl font-bold block font-sans">
                  <AnimatedCounter end={10} suffix="+" duration={1400} />
                </span>
                <span className="text-[10px] sm:text-[11px] text-gray-300 font-sans leading-tight block mt-0.5">
                  Years in Skincare
                </span>
              </div>

              <div className="bg-[#1E1E24] text-white rounded-2xl p-3.5 sm:p-4 text-center shadow-xs">
                <span className="text-xl sm:text-2xl font-bold block font-sans">
                  <AnimatedCounter end={100} suffix="%" duration={1600} />
                </span>
                <span className="text-[10px] sm:text-[11px] text-gray-300 font-sans leading-tight block mt-0.5">
                  Proven Results
                </span>
              </div>

              <div className="bg-[#1E1E24] text-white rounded-2xl p-3.5 sm:p-4 text-center shadow-xs">
                <span className="text-xl sm:text-2xl font-bold block font-sans">
                  <AnimatedCounter end={92} suffix="%" duration={1600} />
                </span>
                <span className="text-[10px] sm:text-[11px] text-gray-300 font-sans leading-tight block mt-0.5">
                  Reorder in 60 Days
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Product Showcase */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full aspect-[4/3] sm:aspect-square max-w-md rounded-2xl overflow-hidden shadow-lg border border-gray-100 bg-[#FAF8FC]">
              <Image
                src="/beauty-cream-new.jpeg"
                alt="Whitely Skincare Collection"
                fill
                sizes="(max-width: 1024px) 100vw, 450px"
                className="object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

