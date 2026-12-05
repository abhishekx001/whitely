'use client'

import Image from 'next/image'
import Link from 'next/link'
import CurvedUnderline from './CurvedUnderline'
import { useProductOverrides } from '../lib/productOverrides'
import { Check } from 'lucide-react'

export default function OurProducts() {
  const overrides = useProductOverrides()

  const products = [
    {
      id: 1,
      name: 'Whitely Beauty Brightening Cream (80g)',
      category: 'Beauty Cream',
      volume: '80 g',
      description: 'Fades dark spots & acne marks for a brighter, smoother skin.',
      topBadge: 'Instant Fresh Glow',
      tags: ['Dark Spots', 'Pigmentation'],
      reviewsCount: '1955',
      indiaPrice: '1599',
      indiaMRP: '1800',
      qatarPrice: '90',
      saveAmount: '201',
      image: '/cream-80g-thumbnail.jpeg',
    },
    {
      id: 6,
      name: 'Whitely Beauty Brightening Cream (40g)',
      category: 'Beauty Cream',
      volume: '40 g',
      description: 'Travel size brightening cream to control blackheads & excess oil.',
      topBadge: 'Deep hydration',
      tags: ['Dull Skin', 'Dry Skin'],
      reviewsCount: '2256',
      indiaPrice: '999',
      indiaMRP: '1200',
      qatarPrice: '70',
      saveAmount: '201',
      image: '/cream-40g-thumbnail.jpeg',
    },
    {
      id: 2,
      name: 'Whitely Beauty Brightening Hand Lotion',
      category: 'Lotion',
      volume: '200 ml',
      description: 'Removes sun tan & reduces uneven skin tone with French lavender.',
      topBadge: 'Worth the Hype',
      tags: ['Dark Knuckles', 'Sun Tan'],
      reviewsCount: '1720',
      indiaPrice: '999',
      indiaMRP: '1200',
      qatarPrice: '70',
      saveAmount: '201',
      image: '/handlotion-thumb.jpeg',
    },
    {
      id: 3,
      name: 'Whitely Beauty Lip Mask',
      category: 'Lip Care',
      volume: '10 g',
      description: 'Deeply moisturizes and repairs dry, cracked lips overnight.',
      topBadge: 'Results in 1 Month',
      tags: ['Dark Lips', 'Lip Pigmentation'],
      reviewsCount: '1347',
      indiaPrice: '599',
      indiaMRP: '799',
      qatarPrice: '50',
      saveAmount: '200',
      image: '/lipbalm-new.jpeg',
    },
    {
      id: 4,
      name: 'Whitely Beauty Brightening Soap',
      category: 'Soap',
      volume: '100 g',
      description: 'Gentle soap for tan removal and brightening glow with donkey milk.',
      topBadge: 'Bio-Cleanse',
      tags: ['Tan Removal', 'Glow'],
      reviewsCount: '1420',
      indiaPrice: '349',
      indiaMRP: '399',
      qatarPrice: '30',
      saveAmount: '50',
      image: '/soap-new.jpeg',
    },
    {
      id: 5,
      name: 'Whitely Beauty Sunscreen',
      category: 'Sun Care',
      volume: '50 ml',
      description: 'SPF 50++++ protection enriched with brightening Vitamin C, zero white cast.',
      topBadge: 'Broad Spectrum',
      tags: ['Sun Protect', 'All Skin'],
      reviewsCount: '1580',
      indiaPrice: '599',
      indiaMRP: '799',
      qatarPrice: '50',
      saveAmount: '200',
      image: '/sunscreen-new2.jpeg',
    }
  ]

  const generateId = (name) => `product-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`

  return (
    <section id="full-products" className="w-full py-12 sm:py-16 bg-white relative border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Section */}
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-deep mb-2 font-sans">
            100% Active Bio-Science
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-brand-ink font-normal leading-tight">
            Complete Collection
          </h2>
          <CurvedUnderline className="w-32 sm:w-44 h-3 mx-auto mt-2 text-[#6B4E9E]" />
        </div>

        {/* Products Grid Matching Image 1 */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
          {products.map((rawProduct) => {
            const productSlug = rawProduct.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
            const ov = overrides[productSlug]
            const product = ov ? {
              ...rawProduct,
              name: ov.name || rawProduct.name,
              image: ov.image || ov.images?.[0] || rawProduct.image,
              indiaPrice: ov.price || rawProduct.indiaPrice,
              indiaMRP: ov.mrp || rawProduct.indiaMRP,
            } : rawProduct
            return (
              <div 
                key={product.id} 
                id={generateId(product.name)}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-[0_4px_20px_rgba(26,22,37,0.04)] hover:shadow-[0_16px_36px_rgba(26,22,37,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
              >
                {/* Product Image Box */}
                <Link 
                  href={`/products/${productSlug}`} 
                  className="relative w-full aspect-square bg-[#FAF8FC] overflow-hidden block"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 300px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Floating Pill on Top Right */}
                  {product.topBadge && (
                    <span className="absolute top-2.5 right-2.5 px-2.5 sm:px-3 py-1 rounded-full bg-white/95 text-[#c43859] border border-[#f0c5d0] text-[9.5px] sm:text-[11px] font-bold shadow-xs pointer-events-none">
                      {product.topBadge}
                    </span>
                  )}
                </Link>

                {/* Details Container */}
                <div className="p-3.5 sm:p-4 flex flex-col flex-grow">
                  {/* Row 1: Verified + Rating + Volume Pill */}
                  <div className="flex items-center justify-between text-xs mb-2">
                    <div className="flex items-center gap-1">
                      <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#0088FF] text-white text-[9px] font-bold shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                      <span className="font-bold text-gray-900 font-sans text-xs">5.0</span>
                      <span className="text-gray-300 mx-1">|</span>
                      <span className="text-[11px] text-gray-500 font-sans">({product.reviewsCount} reviews)</span>
                    </div>
                    <span className="inline-block px-2 py-0.5 rounded-full bg-black text-white text-[9.5px] sm:text-[10px] font-bold font-sans">
                      {product.volume}
                    </span>
                  </div>

                  {/* Row 2: Tag Pills */}
                  <div className="flex flex-wrap gap-1.5 mb-2.5">
                    {product.tags.map((tag, i) => (
                      <span key={i} className="px-2 sm:px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700 text-[10px] sm:text-[11px] font-medium font-sans">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Row 3: Product Title */}
                  <Link href={`/products/${productSlug}`}>
                    <h3 className="text-sm sm:text-base font-medium text-gray-900 font-sans leading-snug hover:text-brand-deep transition-colors line-clamp-2 mb-3">
                      {product.name}
                    </h3>
                  </Link>

                  {/* Row 4: View Details Link (Without Rate and Buy Now) */}
                  <div className="mt-auto pt-3 border-t border-gray-100">
                    <Link
                      href={`/products/${productSlug}`}
                      className="w-full py-2.5 px-3 rounded-xl border border-gray-200 bg-gray-50 hover:bg-black hover:text-white text-gray-900 font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all duration-300 shadow-2xs group/btn"
                    >
                      <span>View Details</span>
                      <span className="text-xs transition-transform duration-200 group-hover/btn:translate-x-1">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

