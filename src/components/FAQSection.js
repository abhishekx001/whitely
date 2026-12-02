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
      question: 'Are Whitely products suitable for sensitive skin?',
      answer: 'Our products are formulated with skin-friendly ingredients, dermatologically tested, and non-comedogenic. However, everyone’s skin can react differently. If you have sensitive or reactive skin, we recommend performing a patch test before introducing any new product.',
    },
    {
      question: 'What key active ingredients do you use?',
      answer: 'We formulate using clinically proven bio-actives including Thiamidol for melanin regulation, pure Micro-Encapsulated Retinol (0.2%), Vitamin C, Broad Spectrum SPF 50++++, and Donkey Milk with Glycerin for natural skin barrier repair.',
    },
    {
      question: 'Do Whitely products contain allergens or harsh chemicals?',
      answer: 'No. Whitely products are 100% free from harsh bleaching agents, steroids, hydroquinone, parabens, and aggressive sulfates. We prioritize gentle, barrier-friendly formulations.',
    },
    {
      question: 'Do you ship across India and Qatar?',
      answer: 'Yes! We deliver across all states in India with Cash on Delivery options, as well as fast international shipping to Qatar and GCC countries.',
    },
    {
      question: 'Should I patch-test a new product?',
      answer: 'Yes, we always recommend applying a small pea-sized amount behind the ear or on your inner jawline for 24 hours prior to full facial application.',
    },
    {
      question: 'What should I do if a product irritates my skin?',
      answer: 'If any irritation occurs, discontinue use and rinse with cool water. You can reach out to our team immediately via WhatsApp for personalized skincare assistance.',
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
              Frequently Asked Questions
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

            {/* Bottom Button (Matching Image 5) */}
            <button
              onClick={() => openWhatsAppModal('Hi Whitely! I have a question regarding your products.')}
              className="mt-6 px-6 py-3 rounded-xl bg-black hover:bg-brand-deep text-white font-semibold text-xs sm:text-sm transition-all shadow-sm cursor-pointer"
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
