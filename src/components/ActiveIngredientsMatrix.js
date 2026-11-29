'use client'

import CurvedUnderline from './CurvedUnderline'

export default function ActiveIngredientsMatrix() {
  const ingredients = [
    {
      name: 'Thiamidol',
      role: 'Melanin Synthesis Regulator',
      bg: 'bg-[#EBF2FE]',
      border: 'border-[#D5E4FD]',
      circleBg: 'bg-gradient-to-br from-[#dce8fc] via-white to-[#cde0fc]',
      description: 'Reduces oiliness, evens tone and calms irritation by regulating melanin synthesis directly at the root.',
      dropletColor: 'text-[#3b82f6]',
    },
    {
      name: 'Retinol (0.2%)',
      role: 'Cellular Renewal',
      bg: 'bg-[#F2EDFD]',
      border: 'border-[#E0D5FB]',
      circleBg: 'bg-gradient-to-br from-[#e8ddfc] via-white to-[#dac8fa]',
      description: 'Clears pores and treats breakouts at the source. Promotes cellular turnover and smooths fine lines and acne marks gently.',
      dropletColor: 'text-[#8b5cf6]',
    },
    {
      name: 'Vitamin C & SPF 50',
      role: 'Natural Brightener',
      bg: 'bg-[#FFF5E6]',
      border: 'border-[#FFE7C2]',
      circleBg: 'bg-gradient-to-br from-[#feebd0] via-white to-[#fddcb0]',
      description: 'A natural brightener that fades dark spots and pigmentation over time while shielding against harmful photo-damage.',
      dropletColor: 'text-[#f59e0b]',
    },
    {
      name: 'Donkey Milk & Glycerin',
      role: 'Barrier Lipid Shield',
      bg: 'bg-[#EDF7F1]',
      border: 'border-[#D3EEDB]',
      circleBg: 'bg-gradient-to-br from-[#dcf2e3] via-white to-[#ccecd6]',
      description: 'Targets stubborn pigmentation without disrupting your skin barrier, locking in 72-hour deep, natural hydration.',
      dropletColor: 'text-[#10b981]',
    },
  ]

  return (
    <section className="w-full py-12 sm:py-16 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Section (Matching Image 2) */}
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-sans font-bold text-gray-900 tracking-tight">
            The Science Behind Every Whitely Formula
          </h2>
          <CurvedUnderline className="w-36 sm:w-52 h-3.5 mx-auto mt-2.5 text-[#6B4E9E]" />
        </div>

        {/* 4 Pastel Cards Matching Image 2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {ingredients.map((item, idx) => (
            <div
              key={idx}
              className={`${item.bg} ${item.border} border rounded-2xl p-6 sm:p-7 flex flex-col items-center text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1`}
            >
              {/* Ingredient Subtitle */}
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400 font-sans mb-1.5">
                INGREDIENT
              </span>

              {/* Ingredient Title */}
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 font-sans mb-5">
                {item.name}
              </h3>

              {/* Magnifying Circular Droplet/Active Graphic */}
              <div className={`w-28 h-28 sm:w-32 sm:h-32 rounded-full ${item.circleBg} shadow-inner border border-white/80 flex items-center justify-center p-3 mb-6 relative overflow-hidden group`}>
                <div className="absolute inset-2 rounded-full bg-white/40 backdrop-blur-xs flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/70 shadow-sm flex items-center justify-center">
                    <svg className={`w-8 h-8 ${item.dropletColor} opacity-85`} viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-[13px] text-gray-600 font-sans leading-relaxed mt-auto">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

