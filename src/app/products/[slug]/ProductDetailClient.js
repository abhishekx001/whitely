'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useState, useEffect, useRef, useMemo } from 'react'
import { useWhatsApp } from '../../../hooks/useWhatsApp'
import { Star, ShieldCheck, Leaf, Stethoscope, Check } from 'lucide-react'
import TestimonialSection from '../../../components/TestimonialSection'
import CurvedUnderline from '../../../components/CurvedUnderline'
import ProductIngredientsSection from '../../../components/ProductIngredientsSection'
import FAQSection from '../../../components/FAQSection'
import Link from 'next/link'
import { products } from '../../../data/products'
import { mergeProductOverride, useProductOverrides } from '../../../lib/productOverrides'
import { useAuth } from '../../../context/AuthContext'
import { useCart } from '../../../context/CartContext'
import { useRouter } from 'next/navigation'

export default function ProductDetailClient({ product: initialProduct }) {
  const overrides = useProductOverrides()
  const product = useMemo(
    () => mergeProductOverride(initialProduct, overrides[initialProduct?.slug]),
    [initialProduct, overrides]
  )
  const { openWhatsAppModal } = useWhatsApp()
  const [selectedImage, setSelectedImage] = useState(product?.image || product?.images?.[0])
  const [isScrolled, setIsScrolled] = useState(false)
  const galleryRef = useRef(null)
  const scrollRef = useRef(null)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(true)

  useEffect(() => {
    if (product) {
      setSelectedImage(product.image || product.images?.[0])
      if (galleryRef.current) {
        galleryRef.current.scrollLeft = 0
      }
    }
  }, [product])

  const scrollToImage = (img, idx) => {
    setSelectedImage(img)
    if (galleryRef.current) {
      galleryRef.current.scrollTo({
        left: idx * galleryRef.current.clientWidth,
        behavior: 'smooth'
      })
    }
  }

  const handleGalleryScroll = () => {
    const el = galleryRef.current
    if (!el || !product?.images?.length || !el.clientWidth) return
    const idx = Math.round(el.scrollLeft / el.clientWidth)
    const img = product.images[idx]
    if (img && img !== selectedImage) {
      setSelectedImage(img)
    }
  }

  const { user } = useAuth()
  const { addToCart } = useCart()
  const router = useRouter()
  
  const [addingToCart, setAddingToCart] = useState(false)
  const [addedItem, setAddedItem] = useState(false)
  
  const [addingRec, setAddingRec] = useState(null)
  const [addedRec, setAddedRec] = useState(null)

  const generateId = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
      setShowLeftArrow(scrollLeft > 10)
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10)
    }
  }

  useEffect(() => {
    checkScroll()
    window.addEventListener('resize', checkScroll)
    return () => window.removeEventListener('resize', checkScroll)
  }, [])

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 280;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  }

  // For sticky mobile bottom bar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  }

  const handleAddToCart = async (e, customProduct = null) => {
    e?.preventDefault()
    const targetProduct = customProduct || product
    
    if (!user) {
      router.push(`/login?redirect=/products/${generateId(targetProduct.name)}`)
      return
    }

    if (customProduct) {
      setAddingRec(targetProduct.name)
    } else {
      setAddingToCart(true)
    }
    
    const success = await addToCart({ ...targetProduct, slug: generateId(targetProduct.name) })
    
    if (success) {
      if (customProduct) {
        setAddedRec(targetProduct.name)
        setTimeout(() => setAddedRec(null), 2000)
      } else {
        setAddedItem(true)
        setTimeout(() => setAddedItem(false), 2000)
      }
    }
    
    if (customProduct) {
      setAddingRec(null)
    } else {
      setAddingToCart(false)
    }
  }

  const handleBuyNow = () => {
    const qatarText = product.qatarPrice ? ` / ${product.qatarPrice} QAR` : ''
    openWhatsAppModal(`Hi Whitely! I want to order:\n• ${product.name} (₹${product.price}${qatarText})\n\nPlease confirm my order and shipping details.`)
  }

  return (
    <div className="w-full bg-brand-base relative pb-16 lg:pb-0">
      {/* Mobile Sticky Buy Bar */}
      <div className={`lg:hidden fixed bottom-0 left-0 right-0 bg-brand-base border-t border-brand-ink/10 p-3 z-50 shadow-lg transition-transform duration-300 ${isScrolled ? 'translate-y-0' : 'translate-y-full'}`}>
        <div className="flex items-center gap-2 max-w-md mx-auto">
          <div className="flex flex-col mr-2 shrink-0">
            <span className="text-[10px] text-brand-muted font-sans line-through leading-none">₹{product.mrp}</span>
            <span className="text-lg font-normal font-serif text-brand-ink leading-tight">₹{product.price}</span>
          </div>
          <button
            onClick={handleAddToCart}
            disabled={addingToCart || addedItem}
            className="flex-1 bg-brand-soft text-brand-ink font-semibold py-2.5 px-2 rounded-sm border border-brand-ink/20 hover:bg-brand-pale transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-xs text-center uppercase tracking-wider"
          >
            {addedItem ? 'Added!' : addingToCart ? 'Adding...' : 'Add to Cart'}
          </button>
          <button
            onClick={handleBuyNow}
            className="flex-1 bg-brand-ink hover:bg-brand-deep text-brand-base font-semibold py-3 px-3 rounded-xl transition-all duration-300 text-xs text-center flex items-center justify-center gap-2 shadow-md active:scale-95"
          >
            <svg className="w-4 h-4 text-[#25D366] fill-current" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            <span>Buy Now</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">

          {/* Left Column: Image Gallery + Thumbnails Rail (Stitch Design) */}
          <div className="lg:col-span-6 flex flex-col-reverse md:flex-row-reverse gap-3 sm:gap-4">
            {/* Thumbnail Rail (Right vertical strip on md+, horizontal row below on mobile) */}
            {product.images && product.images.length > 1 && (
              <div className="flex md:flex-col gap-2.5 overflow-x-auto md:overflow-visible pb-1 md:pb-0 flex-shrink-0">
                {product.images.map((img, idx) => {
                  const isActive = selectedImage === img
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => scrollToImage(img, idx)}
                      className={`relative w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-xl overflow-hidden bg-[#FAF8FC] transition-all cursor-pointer flex-shrink-0 border-2 ${
                        isActive
                          ? 'border-[#6B4E9E] shadow-md scale-[1.03]'
                          : 'border-brand-ink/10 hover:border-[#6B4E9E]/50 opacity-80 hover:opacity-100'
                      }`}
                      aria-label={`View image ${idx + 1}`}
                    >
                      <Image
                        src={img}
                        alt={`${product.name} thumbnail ${idx + 1}`}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </button>
                  )
                })}
              </div>
            )}

            {/* Main Scrollable Image Gallery (No Arrow Overlays) */}
            <motion.div
              className="relative w-full h-[350px] sm:h-[430px] lg:h-[500px] md:flex-1 rounded-2xl overflow-hidden bg-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <div
                ref={galleryRef}
                onScroll={handleGalleryScroll}
                className="flex w-full h-full overflow-x-auto snap-x snap-mandatory scrollbar-hide scroll-smooth"
              >
                {(product.images && product.images.length > 0 ? product.images : [selectedImage]).map((img, idx) => (
                  <div
                    key={idx}
                    className="relative w-full h-full flex-shrink-0 snap-center"
                  >
                    <Image
                      src={img}
                      alt={`${product.name} ${idx + 1}`}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 1024px) 100vw, 600px"
                      className="object-contain p-2 sm:p-3"
                    />
                  </div>
                ))}
              </div>

              {/* Dots */}
              {product.images && product.images.length > 1 && (
                <div className="absolute bottom-3.5 left-0 right-0 flex justify-center gap-1.5 z-10">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => scrollToImage(img, idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${selectedImage === img ? 'bg-[#6B4E9E] w-7' : 'bg-brand-ink/25 w-2'}`}
                      aria-label={`Select image ${idx + 1}`}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          </div>

          {/* Right Column: Product Info (Stitch + Visual Reference UI, Exact Existing Copy) */}
          <motion.div
            className="lg:col-span-6 flex flex-col pt-1 lg:pt-2"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            {/* Rating + Category Row */}
            <motion.div variants={fadeInUp} className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-1.5 text-xs sm:text-sm font-sans">
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#0088FF] text-white shrink-0">
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                </span>
                <span className="font-semibold text-brand-ink">{product.rating}</span>
                <span className="text-brand-ink/25 mx-0.5">|</span>
                <span className="text-brand-muted">({product.reviewCount})</span>
              </div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#FAF8FC] border border-brand-ink/10 text-[#6B4E9E] text-[10px] font-bold uppercase tracking-[0.18em] font-sans">
                {product.category}
              </span>
            </motion.div>

            {/* Product Name */}
            <motion.h1 variants={fadeInUp} className="text-2xl sm:text-3xl lg:text-4xl font-semibold font-serif text-brand-ink mb-4 leading-tight">
              {product.name}
            </motion.h1>

            {/* Existing Description */}
            <motion.p variants={fadeInUp} className="text-sm lg:text-base text-brand-ink/75 font-sans leading-relaxed mb-5">
              {product.description}
            </motion.p>

            {/* Existing Benefits Checklist in Hero (matching visual reference) */}
            {product.benefits && product.benefits.length > 0 && (
              <motion.ul variants={fadeInUp} className="space-y-2.5 mb-6">
                {product.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#F59E0B]/15 text-[#D97706] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-brand-ink font-sans leading-snug">
                      {benefit}
                    </span>
                  </li>
                ))}
              </motion.ul>
            )}

            {/* Pricing Block */}
            <motion.div variants={fadeInUp} className="flex flex-wrap items-end gap-3 mb-6 py-5 border-y border-brand-ink/10">
              <span className="text-2xl sm:text-3xl font-medium font-serif text-brand-ink">
                ₹{product.price}
              </span>
              <span className="text-base sm:text-lg text-brand-muted line-through mb-0.5 font-sans">
                ₹{product.mrp}
              </span>
              <span className="text-xs font-semibold text-[#00743a] bg-[#00743a]/10 border border-[#00743a]/20 px-2.5 py-1 rounded-full mb-0.5 uppercase tracking-wider font-sans">
                {product.discountPercent}
              </span>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-3 mb-8">
              <button
                onClick={handleBuyNow}
                className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 shadow-md font-semibold text-sm tracking-wider transition-all duration-300 bg-black text-white hover:bg-[#6B4E9E] rounded-xl cursor-pointer hover:shadow-lg active:scale-[0.98]"
              >
                <svg className="w-5 h-5 text-[#25D366] fill-current" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                <span>Buy Now • Order on WhatsApp</span>
              </button>
              <button
                onClick={handleAddToCart}
                disabled={addingToCart || addedItem}
                className="px-6 py-4 rounded-xl border border-brand-ink/15 bg-[#FAF8FC] hover:bg-[#EDE7F6] text-brand-ink font-semibold text-sm tracking-wide transition-colors disabled:opacity-50 cursor-pointer"
              >
                {addedItem ? 'Added!' : addingToCart ? 'Adding...' : 'Add to Cart'}
              </button>
            </motion.div>

            {/* Trust Badges (Always Active Purple Bg + White Logo Style) */}
            <motion.div variants={fadeInUp} className="grid grid-cols-3 gap-2.5 sm:gap-3 pt-5 border-t border-brand-ink/10">
              <div className="flex flex-col items-center text-center gap-2 p-2.5 sm:p-3 rounded-2xl bg-[#FAF8FC] border border-[#6B4E9E]/15 shadow-2xs transition-transform duration-300 hover:-translate-y-0.5">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#6B4E9E] flex items-center justify-center text-white shadow-sm shadow-[#6B4E9E]/25">
                  <Leaf className="w-5 h-5 text-white" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-ink font-sans leading-tight">100%<br />Natural</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2 p-2.5 sm:p-3 rounded-2xl bg-[#FAF8FC] border border-[#6B4E9E]/15 shadow-2xs transition-transform duration-300 hover:-translate-y-0.5">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#6B4E9E] flex items-center justify-center text-white shadow-sm shadow-[#6B4E9E]/25">
                  <ShieldCheck className="w-5 h-5 text-white" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-ink font-sans leading-tight">Derm<br />Approved</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2 p-2.5 sm:p-3 rounded-2xl bg-[#FAF8FC] border border-[#6B4E9E]/15 shadow-2xs transition-transform duration-300 hover:-translate-y-0.5">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#6B4E9E] flex items-center justify-center text-white shadow-sm shadow-[#6B4E9E]/25">
                  <Stethoscope className="w-5 h-5 text-white" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-ink font-sans leading-tight">Doctor<br />Prescribed</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Below the Fold Sections */}

      {/* Key Ingredients & Full Formula (Stitch + Visual Reference UI) */}
      <ProductIngredientsSection product={product} />

      {/* Benefits Section */}
      <div className="w-full py-8 sm:py-12 bg-brand-soft relative border-y border-brand-ink/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="mb-6 sm:mb-10 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted mb-2 font-sans">
              Why it works
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold font-serif text-brand-ink">
              Key Benefits
            </h2>
            <CurvedUnderline />
          </motion.div>

          <motion.div
            className="bg-brand-base rounded-2xl p-5 sm:p-8 lg:p-10 border border-brand-ink/10 shadow-xs"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            <ul className="space-y-4 sm:space-y-5">
              {product.benefits.map((benefit, index) => (
                <motion.li key={index} variants={fadeInUp} className="flex items-start group">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#6B4E9E] text-white flex items-center justify-center mr-4 shadow-2xs">
                    <Check className="w-3.5 h-3.5 stroke-[2.5] text-white" />
                  </div>
                  <span className="text-sm sm:text-base font-medium leading-relaxed text-brand-ink font-sans pt-0.5">
                    {benefit}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      {/* How To Use Section - 3-step visual cards with photography */}
      {product.howToUse && product.howToUse.length > 0 && (
        <div className="w-full py-8 sm:py-12 bg-brand-base relative border-t border-brand-ink/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-8 sm:mb-12"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeInUp}
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted mb-2 font-sans">
                Simple Routine
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold font-serif text-brand-ink">
                How to Use
              </h2>
              <CurvedUnderline />
            </motion.div>

            <div className="relative">
              <div className="hidden lg:block absolute top-[130px] left-[15%] right-[15%] h-[1px] bg-brand-ink/10 z-0"></div>
              <motion.div
                className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 relative z-10"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={staggerContainer}
              >
                {product.howToUse.map((step) => (
                  <motion.div key={step.step} className="flex flex-col items-center text-center group" variants={fadeInUp}>
                    <div className="relative w-[220px] h-[220px] sm:w-[260px] sm:h-[260px] mb-6 rounded-2xl bg-white shadow-sm border border-brand-ink/10 overflow-hidden transition-transform duration-500 group-hover:scale-105 flex items-center justify-center">
                      <Image
                        src={step.image}
                        alt={step.title}
                        fill
                        sizes="(max-width: 640px) 220px, 260px"
                        className="object-cover p-2 rounded-xl"
                      />
                    </div>
                    <div className="w-9 h-9 rounded-full bg-[#6B4E9E] text-white flex items-center justify-center text-sm font-bold font-serif mb-3 -mt-10 relative z-20 shadow-md group-hover:scale-110 transition-transform">
                      {step.step}
                    </div>
                    <div className="px-3 py-1 w-full max-w-[280px]">
                      <h3 className="text-lg sm:text-xl font-semibold mb-1.5 font-serif text-brand-ink">{step.title}</h3>
                      <p className="text-sm leading-relaxed text-brand-ink/70 font-sans">{step.description}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      )}

      {/* Detailed Routine Section - for Beauty Creams */}
      {product.detailedHowToUse && (
        <div className="w-full py-8 sm:py-12 bg-brand-soft relative overflow-hidden border-t border-brand-ink/5">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-8 sm:mb-10"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeInUp}
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted mb-2 font-sans">
                Complete Care
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold font-serif text-brand-ink">
                Recommended Routine
              </h2>
              <CurvedUnderline />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
              {product.detailedHowToUse.map((section, idx) => (
                <motion.div 
                  key={idx} 
                  className="bg-brand-base p-6 sm:p-8 rounded-2xl border border-brand-ink/10 shadow-sm hover:shadow-md transition-shadow duration-300"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeInUp}
                >
                  <h3 className="text-xl sm:text-2xl font-semibold font-serif text-brand-ink mb-4 flex items-center pb-3 border-b border-brand-ink/10">
                    {section.title}
                  </h3>
                  {section.type === 'list' ? (
                    <ul className="space-y-4 font-sans">
                      {section.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-start group">
                          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#6B4E9E] text-white flex items-center justify-center text-xs mr-3.5 mt-0.5 font-bold shadow-2xs">
                            {itemIdx + 1}
                          </span>
                          <span className="text-brand-ink/80 leading-relaxed text-sm md:text-base">{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="pt-1 h-full flex flex-col justify-center">
                      <p className="text-brand-ink/80 font-sans leading-relaxed text-sm md:text-base bg-brand-soft/50 p-5 rounded-xl border-l-4 border-[#6B4E9E] italic">
                        "{section.content}"
                      </p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      )}


      {/* Customer Reviews Section */}
      <div className="w-full py-8 sm:py-12 bg-brand-soft relative border-t border-brand-ink/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="flex flex-col items-center text-center mb-8 sm:mb-10 gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold font-serif text-brand-ink">
                Customer Reviews
              </h2>
              <CurvedUnderline />
            </div>
            <div className="flex items-center gap-3 bg-brand-base px-5 py-2.5 rounded-full border border-brand-ink/10 shadow-2xs">
              <span className="font-serif text-lg sm:text-xl text-brand-ink">{product.rating}</span>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                   <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-[#6B4E9E] text-[#6B4E9E]' : 'text-brand-ink/20'}`} />
                ))}
              </div>
              <span className="text-xs sm:text-sm text-brand-muted uppercase tracking-wider ml-1">{product.reviewCount}</span>
            </div>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            {product.reviews.map((review, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="bg-brand-base rounded-2xl p-6 sm:p-7 border border-brand-ink/10 transition-shadow duration-300 hover:shadow-sm"
              >
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#6B4E9E] text-white flex items-center justify-center font-serif text-base shadow-xs">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold font-sans text-brand-ink text-sm uppercase tracking-wider">{review.name}</h4>
                    <div className="flex gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'fill-[#6B4E9E] text-[#6B4E9E]' : 'fill-brand-ink/10 text-brand-ink/10'}`} />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-brand-ink/80 font-sans leading-relaxed italic">
                  "{review.text}"
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Video Reviews Section */}
      <TestimonialSection
        compact
        title="Happy Customers"
        subtitle="See the visible results and hear from our happy customers"
        testimonials={[
          { id: 7, quote: "Whitely has completely transformed my skincare routine! I am obsessed with the results.", videoSrc: "/videos/vid1.mp4" },
          { id: 6, quote: "Excellent products! Highly satisfied with the results and quality.", videoSrc: "/videos/vid2.mp4" },
          { id: 5, quote: "Absolutely love Whitely products! The quality is outstanding and the results speak for themselves.", videoSrc: "/videos/vid3.mp4" },
          { id: 3, quote: "Whitely products transformed my skincare routine. Visible results in just weeks!", videoSrc: "/videos/vid4.mp4" },
          { id: 2, quote: "I'm in love with Whitely! It keeps my skin soft and glowing all day long. Highly recommend!", videoSrc: "/videos/vid5.mp4" }
        ]}
      />

      {/* FAQ Section for All Individual Products */}
      <FAQSection compact />


      {/* Product Recommendations (Horizontal Scroll) */}
      <div className="w-full py-8 sm:py-12 bg-brand-base relative border-t border-brand-ink/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-6 sm:mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold font-serif text-brand-ink">
              You May Also Like
            </h2>
            <CurvedUnderline />
          </div>

          {/* Slider Arrows */}
          {showLeftArrow && (
            <button 
              onClick={() => scroll('left')}
              className="flex absolute left-2 sm:left-0 top-[60%] -translate-y-1/2 w-12 h-12 rounded-sm bg-brand-base/90 backdrop-blur-sm items-center justify-center text-brand-ink shadow-sm hover:bg-brand-soft transition-colors z-10 border border-brand-ink/10"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" /></svg>
            </button>
          )}
          
          {showRightArrow && (
            <button 
              onClick={() => scroll('right')}
              className="flex absolute right-2 sm:right-0 top-[60%] -translate-y-1/2 w-12 h-12 rounded-sm bg-brand-base/90 backdrop-blur-sm items-center justify-center text-brand-ink shadow-sm hover:bg-brand-soft transition-colors z-10 border border-brand-ink/10"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" /></svg>
            </button>
          )}

          <div 
            ref={scrollRef} 
            onScroll={checkScroll} 
            className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4 pt-1 snap-x snap-mandatory"
          >
            {products.filter(p => p.name !== product.name).map((recProduct, idx) => (
              <div key={idx} className="w-[78vw] sm:w-[300px] lg:w-[320px] flex-shrink-0 snap-start bg-brand-base rounded-2xl border border-brand-ink/10 overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col">
                <Link href={`/products/${recProduct.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`} className="relative h-[320px] w-full bg-brand-soft overflow-hidden block">
                  <Image
                    src={recProduct.images[0]}
                    alt={recProduct.name}
                    fill
                    sizes="(max-width: 640px) 280px, 320px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>
                <div className="p-6 flex flex-col flex-1">
                  <Link href={`/products/${recProduct.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`}>
                    <h3 className="font-normal font-serif text-brand-ink text-lg line-clamp-2 mb-4 group-hover:text-brand-deep transition-colors">
                      {recProduct.name}
                    </h3>
                  </Link>
                  <div className="flex items-end justify-between mt-auto pt-2">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-brand-muted line-through mb-1">₹{recProduct.mrp}</span>
                      <span className="text-lg font-normal font-serif text-brand-ink">₹{recProduct.price}</span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.preventDefault()
                        const msg = `Hi Whitely! I want to order ${recProduct.name} (Price: Rs. ${recProduct.price}). Please confirm my order details.`
                        openWhatsAppModal(msg)
                      }}
                      className="text-xs tracking-wider px-3.5 py-2 rounded-lg bg-black text-white font-semibold hover:bg-brand-deep transition-colors shadow-xs"
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
