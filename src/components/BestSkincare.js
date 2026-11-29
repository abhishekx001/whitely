'use client'

import CurvedUnderline from './CurvedUnderline'
import { Sparkles, Star, PackageCheck, ShieldCheck, RefreshCw, Droplets } from 'lucide-react'

export default function BestSkincare() {
  const marqueeItems = [
    'Dermatologically Tested in India',
    'Simple 3-Step Routine: Cleanse, Moisturize, Protect',
    'Formulated for Melanin-Rich Skin',
    '100% Skin Barrier Safe & Paraben-Free',
    'Doctor Prescribed Bio-Actives',
    '72-Hour Botanical Deep Moisture Lock',
    'Visible Even-Tone Results in 14 Days',
    'Non-Comedogenic & Zero Harsh Bleach'
  ]

  return (
    <section className="w-full bg-[#FAF8FC] py-12 sm:py-16 relative overflow-hidden border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-brand-deep/20 text-brand-deep shadow-2xs text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] font-sans mb-3">
            <Sparkles className="w-3.5 h-3.5 text-brand-deep" />
            <span>In India</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-sans text-gray-900 tracking-tight">
            Premium Skin Care
          </h2>
          <CurvedUnderline className="w-32 sm:w-44 h-3 mx-auto mt-2 text-[#6B4E9E]" />
        </div>

        {/* Intro Editorial Description */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <p className="text-xs sm:text-sm md:text-base text-gray-600 font-sans leading-relaxed mb-3">
            We believe healthy skin is achievable for everyone. A good skincare routine should be simple &mdash; cleanse, moisturize, and protect.
          </p>
          <p className="text-xs sm:text-sm md:text-base text-gray-600 font-sans leading-relaxed">
            Whitely products provide perfect moisturization, nourishing your skin without harming the skin barrier. We stand out in the crowd and provide you <strong className="text-gray-900 font-semibold">the best skin care products in India</strong> to help you achieve flawless skin.
          </p>
        </div>

        {/* 2 Big Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6">
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-gray-100 shadow-[0_4px_20px_rgba(26,22,37,0.04)] flex items-start gap-4 sm:gap-5 transition-all duration-300 hover:shadow-md">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200/60 flex items-center justify-center text-amber-600 shrink-0">
              <Star className="w-6 h-6 fill-amber-400 text-amber-500" />
            </div>
            <div>
              <span className="text-2xl sm:text-3xl font-bold font-sans text-gray-900 tracking-tight block">
                1000+
              </span>
              <span className="text-xs sm:text-sm font-bold text-amber-700 font-sans block mb-1">
                Happy Reviews
              </span>
              <p className="text-xs sm:text-[13px] text-gray-500 font-sans leading-relaxed">
                Real results from our growing community. Verified skin transformations and 5-star experiences across India.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-gray-100 shadow-[0_4px_20px_rgba(26,22,37,0.04)] flex items-start gap-4 sm:gap-5 transition-all duration-300 hover:shadow-md">
            <div className="w-12 h-12 rounded-2xl bg-[#f4effc] border border-brand-deep/20 flex items-center justify-center text-brand-deep shrink-0">
              <PackageCheck className="w-6 h-6 text-brand-deep" />
            </div>
            <div>
              <span className="text-2xl sm:text-3xl font-bold font-sans text-gray-900 tracking-tight block">
                300+
              </span>
              <span className="text-xs sm:text-sm font-bold text-brand-deep font-sans block mb-1">
                Products Sold
              </span>
              <p className="text-xs sm:text-[13px] text-gray-500 font-sans leading-relaxed">
                Trusted formulations delivered nationwide with express dispatch and Cash on Delivery.
              </p>
            </div>
          </div>
        </div>

        {/* 3 Key Ingredient Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-[0_4px_20px_rgba(26,22,37,0.04)] flex flex-col justify-between transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
            <div>
              <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-200/60 flex items-center justify-center text-blue-600 mb-4">
                <ShieldCheck className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-deep block mb-1 font-sans">
                Key Ingredient
              </span>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 font-sans mb-2">
                Thiamidol
              </h3>
            </div>
            <p className="text-xs sm:text-[13px] text-gray-600 font-sans leading-relaxed mt-2">
              Effectively reduces dark spots and prevents their re-appearance by regulating melanin synthesis directly at the source.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-[0_4px_20px_rgba(26,22,37,0.04)] flex flex-col justify-between transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
            <div>
              <div className="w-11 h-11 rounded-xl bg-purple-50 border border-purple-200/60 flex items-center justify-center text-purple-600 mb-4">
                <RefreshCw className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-deep block mb-1 font-sans">
                Key Ingredient
              </span>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 font-sans mb-2">
                Retinol (0.2%)
              </h3>
            </div>
            <p className="text-xs sm:text-[13px] text-gray-600 font-sans leading-relaxed mt-2">
              Promotes cellular renewal, clears pores, and gently smooths fine lines and acne marks without barrier irritation.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-[0_4px_20px_rgba(26,22,37,0.04)] flex flex-col justify-between transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
            <div>
              <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200/60 flex items-center justify-center text-emerald-600 mb-4">
                <Droplets className="w-5 h-5 text-emerald-600" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-deep block mb-1 font-sans">
                Key Ingredient
              </span>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 font-sans mb-2">
                Glycerin
              </h3>
            </div>
            <p className="text-xs sm:text-[13px] text-gray-600 font-sans leading-relaxed mt-2">
              Provides deep, 72-hour botanical hydration, locking moisture in and reinforcing the protective skin barrier.
            </p>
          </div>
        </div>

        {/* Continuous Trust Marquee with Gaps */}
        <div className="mt-12 sm:mt-14 pt-8 border-t border-gray-200/70 relative w-full overflow-hidden select-none">
          {/* Subtle side fade scrims */}
          <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-[#FAF8FC] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-[#FAF8FC] to-transparent z-10 pointer-events-none" />

          <div className="overflow-hidden w-full flex items-center">
            <div className="animate-marquee-smooth flex items-center gap-5 sm:gap-7">
              {[...marqueeItems, ...marqueeItems].map((item, idx) => (
                <div
                  key={idx}
                  className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white border border-gray-200/80 shadow-2xs shrink-0 hover:border-brand-deep/30 transition-colors"
                >
                  <span className="text-brand-deep text-xs">✦</span>
                  <span className="text-xs sm:text-[13px] font-bold text-gray-800 font-sans tracking-wide">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
