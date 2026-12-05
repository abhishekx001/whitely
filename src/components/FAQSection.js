'use client'

import { useState } from 'react'
import Image from 'next/image'
import CurvedUnderline from './CurvedUnderline'
import { ChevronDown } from 'lucide-react'
import { useWhatsApp } from '../hooks/useWhatsApp'

export default function FAQSection({ compact = false }) {
  const { openWhatsAppModal } = useWhatsApp()
  const [openIndex, setOpenIndex] = useState(0)

  const faqs = [
    {
      question: '1. Skin Brightening, Not Skin Whitening',
      answer: 'Whitely Beauty is formulated to support natural-looking skin brightness and improve the overall appearance of your skin. It is a skin-brightening product, not a skin-whitening cream.',
    },
    {
      question: '2. Suitable for All Skin Types',
      answer: 'The product is formulated for all skin types. However, individual skin types and sensitivities may vary. If you are unsure whether the product is suitable for your skin, we recommend performing a patch test before applying it to your face.',
    },
    {
      question: '3. Patch Test Recommendation',
      answer: 'Apply a small amount of the product to a discreet area of your skin, such as the inner arm. Observe the area for 24 hours. If you experience irritation, redness, itching or discomfort, discontinue use. If no reaction occurs, you may proceed with facial application as directed.',
    },
    {
      question: '4. Consistent Usage for Better Results',
      answer: 'For optimal results, use the product consistently according to the recommended instructions. With regular use, you may notice improvements in your skin’s overall appearance. Once you achieve your desired results, reduce usage to 1–2 times per week as part of your maintenance routine.',
    },
    {
      question: '5. Age Recommendation',
      answer: 'Recommended for individuals aged 17 years and above.',
    },
    {
      question: '6. Pregnancy & Breastfeeding Advisory',
      answer: 'This product is not recommended for pregnant or breastfeeding women.',
    },
    {
      question: '7. Important Reminder',
      answer: 'Every individual’s skin is unique. Results may vary depending on skin type, skin condition and consistency of use. Always follow the recommended usage instructions for the best skincare experience.',
    },
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index)
  }

  return (
    <section className={`w-full bg-white border-t border-brand-ink/10 ${compact ? 'py-8 sm:py-12' : 'py-12 sm:py-16'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Accordion */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start w-full">
            <h2 className={`text-2xl sm:text-3xl lg:text-4xl tracking-tight text-center lg:text-left ${compact ? 'font-semibold font-serif text-brand-ink' : 'font-bold font-sans text-gray-900'}`}>
              Product Information &amp; Important Usage Guidelines
            </h2>
            <CurvedUnderline className="w-28 sm:w-40 h-3 mt-2 mb-6 sm:mb-8 mx-auto lg:mx-0 text-[#6B4E9E]" />

            <div className="w-full divide-y divide-gray-100">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index
                return (
                  <div key={index} className="py-4">
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="w-full flex items-center justify-between text-left gap-4 cursor-pointer group"
                    >
                      <span className="text-sm sm:text-base font-semibold text-gray-900 font-sans group-hover:text-brand-deep transition-colors">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-gray-500 shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pt-2.5 pr-6">
                        <p className="text-xs sm:text-sm text-gray-600 font-sans leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Tagline & Bottom Button */}
            <p className="mt-6 text-xs sm:text-sm font-semibold text-[#6B4E9E] font-sans text-center lg:text-left">
              Whitely Beauty – Care for Your Skin. Confidence in Your Glow.
            </p>
            <button
              onClick={() => openWhatsAppModal('Hi Whitely! I have a question regarding your products.')}
              className="mt-4 px-6 py-3 rounded-xl bg-black hover:bg-brand-deep text-white font-semibold text-xs sm:text-sm transition-all shadow-sm cursor-pointer"
            >
              Got more queries?
            </button>
          </div>

          {/* Right Column: Visual Showcase (Hidden on Mobile) */}
          <div className="hidden lg:flex lg:col-span-5 justify-center sticky top-28">
            <div className="relative w-full aspect-[4/3] sm:aspect-square max-w-md rounded-2xl overflow-hidden shadow-lg border border-gray-100 bg-[#FAF8FC]">
              <Image
                src="/handlotion-new.jpeg"
                alt="Whitely Skincare"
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
