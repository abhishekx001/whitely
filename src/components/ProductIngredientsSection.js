'use client'

import { motion } from 'framer-motion'
import CurvedUnderline from './CurvedUnderline'

function getIngredientTheme(name = '') {
  const lower = name.toLowerCase()
  if (lower.includes('retinol') || lower.includes('vitamin') || lower.includes('carrot')) {
    return {
      badge: 'VITAMIN',
      badgeClass: 'bg-[#F59E0B] text-white',
      sphereStyle: 'radial-gradient(circle at 35% 30%, #FFF7E0 0%, #FDE2A6 45%, #F4BA4E 100%)',
      bubbleBorder: 'border-amber-200/80',
      dropletBg: 'bg-amber-300/35',
    }
  }
  if (lower.includes('donkey') || lower.includes('olive') || lower.includes('coconut') || lower.includes('shea')) {
    return {
      badge: 'NATURAL',
      badgeClass: 'bg-[#10B981] text-white',
      sphereStyle: 'radial-gradient(circle at 35% 30%, #FFFFFF 0%, #F3F6F4 55%, #DCE6DF 100%)',
      bubbleBorder: 'border-emerald-200/70',
      dropletBg: 'bg-emerald-200/30',
    }
  }
  return {
    badge: 'CLINICAL',
    badgeClass: 'bg-[#1A88FF] text-white',
    sphereStyle: 'radial-gradient(circle at 35% 30%, #FFFFFF 0%, #EEF2FF 55%, #DCE5FA 100%)',
    bubbleBorder: 'border-slate-200/90',
    dropletBg: 'bg-slate-300/25',
  }
}

export default function ProductIngredientsSection({ product }) {
  const keyIngredients = product?.keyIngredients || []
  const ingredientsText = Array.isArray(product?.ingredients)
    ? product.ingredients.join(', ')
    : product?.ingredients

  return (
    <section className="w-full py-8 sm:py-12 bg-white relative border-t border-brand-ink/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading aligned uniformly with CurvedUnderline */}
        <div className="text-center mb-6 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold font-serif text-brand-ink tracking-tight">
            Key Ingredients
          </h2>
          <CurvedUnderline className="w-28 sm:w-40 h-3 mx-auto mt-2 text-[#6B4E9E]" />
        </div>

        {/* Key Ingredients Cards Grid */}
        <div className="relative">
          <div
            className="flex md:grid md:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible pb-2 md:pb-0 snap-x scrollbar-hide"
          >
            {keyIngredients.map((ingredient, idx) => {
              const theme = getIngredientTheme(ingredient.name)
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="w-[260px] sm:w-[290px] md:w-auto flex-shrink-0 snap-start bg-white rounded-2xl border border-gray-200/90 p-6 sm:p-7 shadow-[0_4px_20px_rgba(26,22,37,0.04)] hover:shadow-[0_14px_32px_rgba(107,78,158,0.1)] hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center"
                >
                  {/* Circular Macro Serum/Active Texture Visual */}
                  <div
                    className={`relative w-32 h-32 sm:w-36 sm:h-36 rounded-full mb-5 overflow-hidden border ${theme.bubbleBorder} shadow-inner flex items-center justify-center`}
                    style={{ background: theme.sphereStyle }}
                  >
                    {/* Realistic fluid droplets inside macro circle */}
                    <div className={`absolute w-16 h-16 rounded-full ${theme.dropletBg} border border-white/80 shadow-sm top-5 left-5 backdrop-blur-[1px]`} />
                    <div className={`absolute w-10 h-10 rounded-full ${theme.dropletBg} border border-white/80 shadow-xs bottom-5 right-6`} />
                    <div className="absolute w-5 h-5 rounded-full bg-white/75 top-7 right-8 shadow-xs" />
                    <div className="absolute w-3 h-3 rounded-full bg-white/90 top-8 left-9" />
                    <div className="w-20 h-20 rounded-full bg-white/30 border border-white/60 shadow-inner" />
                  </div>

                  {/* Ingredient Name */}
                  <h3 className="text-lg sm:text-xl font-bold font-sans text-brand-ink mb-2.5">
                    {ingredient.name}
                  </h3>

                  {/* Existing Description */}
                  <p className="text-xs sm:text-sm text-gray-600 font-sans leading-relaxed mb-6 flex-1">
                    {ingredient.description}
                  </p>

                  {/* Pill Badge at Bottom */}
                  <span
                    className={`w-full max-w-[190px] py-2 px-4 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider font-sans shadow-xs ${theme.badgeClass}`}
                  >
                    {theme.badge}
                  </span>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Full Ingredients & Our Promise */}
        {ingredientsText && (
          <div className="mt-6 sm:mt-8 bg-[#FAF8FC] rounded-2xl border border-brand-ink/10 p-5 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-start">
              <div className="lg:col-span-8 text-center sm:text-left">
                <h3 className="text-xl sm:text-2xl font-semibold font-serif text-brand-ink mb-2.5">
                  Full Ingredients
                </h3>
                <p className="text-xs sm:text-sm text-brand-ink/75 font-sans leading-relaxed uppercase tracking-wider">
                  {ingredientsText}
                </p>
              </div>

              <div className="lg:col-span-4 lg:border-l lg:border-brand-ink/10 lg:pl-8 pt-4 lg:pt-0 border-t lg:border-t-0 border-brand-ink/10 text-center sm:text-left">
                <h3 className="text-xl font-semibold font-serif text-brand-ink mb-2">
                  Our Promise
                </h3>
                <div className="flex flex-col">
                  <span className="font-bold font-sans uppercase tracking-wider text-xs sm:text-sm text-brand-ink mb-1">
                    Cruelty Free
                  </span>
                  <span className="text-sm text-brand-ink/70 font-sans">
                    Never tested on animals. Always ethical.
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
