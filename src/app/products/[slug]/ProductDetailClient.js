'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import { useWhatsApp } from '../../../hooks/useWhatsApp'
import { Star, ShieldCheck, Truck, Leaf, Stethoscope } from 'lucide-react'
import TestimonialSection from '../../../components/TestimonialSection'
import Link from 'next/link'
import { products } from '../../../data/products'
import { useAuth } from '../../../context/AuthContext'
import { useCart } from '../../../context/CartContext'
import { useRouter } from 'next/navigation'

export default function ProductDetailClient({ product }) {
  const { openWhatsAppModal } = useWhatsApp()
  const [selectedImage, setSelectedImage] = useState(product?.image || product?.images?.[0])
  const [isScrolled, setIsScrolled] = useState(false)
  const scrollRef = useRef(null)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(true)

  useEffect(() => {
    if (product) {
      setSelectedImage(product.image || product.images?.[0])
    }
  }, [product])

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
    <div className="w-full bg-brand-base relative pb-24 lg:pb-0">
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">

          {/* Left Column: Image Gallery */}
          <div className="flex flex-col gap-4">
            {/* Main Image with Carousel Controls */}
            <motion.div
              className="relative w-full aspect-[4/5] bg-brand-soft rounded-sm overflow-hidden border border-brand-ink/5 group"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Image
                src={selectedImage}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover transition-transform duration-700 lg:group-hover:scale-105"
              />

              {/* Carousel Arrows */}
              {product.images && product.images.length > 1 && (
                <>
                  {product.images.indexOf(selectedImage) > 0 && (
                    <button
                      onClick={() => {
                        const currentIndex = product.images.indexOf(selectedImage)
                        setSelectedImage(product.images[currentIndex - 1])
                      }}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-sm bg-brand-base/80 backdrop-blur-sm flex items-center justify-center text-brand-ink shadow-sm hover:bg-brand-base transition-colors border border-brand-ink/10"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" /></svg>
                    </button>
                  )}
                  {product.images.indexOf(selectedImage) < product.images.length - 1 && (
                    <button
                      onClick={() => {
                        const currentIndex = product.images.indexOf(selectedImage)
                        setSelectedImage(product.images[currentIndex + 1])
                      }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-sm bg-brand-base/80 backdrop-blur-sm flex items-center justify-center text-brand-ink shadow-sm hover:bg-brand-base transition-colors border border-brand-ink/10"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" /></svg>
                    </button>
                  )}

                  {/* Dots */}
                  <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                    {product.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedImage(img)}
                        className={`h-1 transition-all duration-300 rounded-none ${selectedImage === img ? 'bg-brand-ink w-8' : 'bg-brand-ink/30 w-4'}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </motion.div>
          </div>

          {/* Right Column: Product Info */}
          <motion.div
            className="flex flex-col pt-4 lg:pt-10"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            {/* Category & Title */}
            <motion.div variants={fadeInUp} className="mb-4">
              <span className="inline-block px-3 py-1 bg-brand-soft border border-brand-ink/10 text-brand-muted text-[10px] font-bold uppercase tracking-[0.2em] font-sans">
                {product.category}
              </span>
            </motion.div>

            <motion.h1 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-normal font-serif text-brand-ink mb-6 leading-tight">
              {product.name}
            </motion.h1>

            {/* Rating */}
            <motion.div variants={fadeInUp} className="flex items-center gap-3 mb-8">
              <div className="flex items-center text-brand-ink">
                {[...Array(5)].map((_, i) => (
                   <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-brand-ink text-brand-ink' : 'text-brand-ink/20'}`} />
                ))}
              </div>
              <span className="text-sm text-brand-muted font-sans uppercase tracking-wider">{product.reviewCount} Reviews</span>
            </motion.div>

            {/* Pricing Block */}
            <motion.div variants={fadeInUp} className="flex items-end gap-4 mb-8 pb-8 border-b border-brand-ink/10">
              <span className="text-3xl lg:text-4xl font-normal font-serif text-brand-ink">
                ₹{product.price}
              </span>
              <span className="text-lg text-brand-muted line-through mb-1">
                ₹{product.mrp}
              </span>
              <span className="text-xs font-semibold text-brand-ink bg-brand-soft border border-brand-ink/10 px-2 py-1 mb-1 uppercase tracking-wider">
                {product.discountPercent}
              </span>
            </motion.div>

            <motion.p variants={fadeInUp} className="text-sm lg:text-base text-brand-ink/80 font-sans leading-relaxed mb-10">
              {product.description}
            </motion.p>
            
            {/* Single Buy Now Button (WhatsApp Order) */}
            <motion.div variants={fadeInUp} className="flex gap-4 mb-10">
              <button
                onClick={handleBuyNow}
                className="w-full inline-flex items-center justify-center gap-2.5 px-8 py-4 shadow-md font-semibold text-sm tracking-wider transition-all duration-300 bg-black text-white hover:bg-brand-deep rounded-xl cursor-pointer hover:shadow-lg active:scale-[0.98]"
              >
                <svg className="w-5 h-5 text-[#25D366] fill-current" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                <span>Buy Now • Order on WhatsApp</span>
              </button>
            </motion.div>

            {/* Trust Badges */}
            <motion.div variants={fadeInUp} className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-brand-ink/10">
              <div className="flex flex-col items-center text-center gap-2 group">
                <div className="w-11 h-11 rounded-sm bg-brand-soft flex items-center justify-center text-brand-ink transition-colors group-hover:bg-brand-ink group-hover:text-brand-base border border-brand-ink/5">
                  <Leaf className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-muted font-sans">100%<br />Natural</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2 group">
                <div className="w-11 h-11 rounded-sm bg-brand-soft flex items-center justify-center text-brand-ink transition-colors group-hover:bg-brand-ink group-hover:text-brand-base border border-brand-ink/5">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-muted font-sans">Derm<br />Approved</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2 group">
                <div className="w-11 h-11 rounded-sm bg-brand-soft flex items-center justify-center text-brand-ink transition-colors group-hover:bg-brand-ink group-hover:text-brand-base border border-brand-ink/5">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-muted font-sans">Doctor<br />Prescribed</span>
              </div>
              <div className="flex flex-col items-center text-center gap-2 group">
                <div className="w-11 h-11 rounded-sm bg-brand-soft flex items-center justify-center text-brand-ink transition-colors group-hover:bg-brand-ink group-hover:text-brand-base border border-brand-ink/5">
                  <Truck className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-muted font-sans">Cash on<br />Delivery</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Below the Fold Sections */}

      {/* Ingredients & Promise Section */}
      <div className="w-full mt-12 py-16 bg-brand-base relative border-t border-brand-ink/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Full Ingredients */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeInUp}
            >
              <h3 className="text-2xl font-normal font-serif text-brand-ink mb-6">Full Ingredients</h3>
              <p className="text-sm text-brand-ink/70 font-sans leading-relaxed uppercase tracking-widest text-justify">
                {Array.isArray(product.ingredients) ? product.ingredients.join(', ') : product.ingredients}
              </p>
            </motion.div>

            {/* Key Ingredients & Promise */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={staggerContainer}
              className="flex flex-col gap-8"
            >
              <div>
                <h3 className="text-2xl font-normal font-serif text-brand-ink mb-6">Key Ingredients</h3>
                <div className="space-y-6">
                  {product.keyIngredients && product.keyIngredients.map((ingredient, idx) => (
                    <div key={idx} className="flex flex-col">
                      <span className="font-bold font-sans uppercase tracking-wider text-sm text-brand-ink mb-1">{ingredient.name}</span>
                      <span className="text-sm text-brand-ink/70 font-sans">{ingredient.description}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="pt-8 border-t border-brand-ink/10">
                <h3 className="text-xl font-normal font-serif text-brand-ink mb-4">Our Promise</h3>
                <div className="flex flex-col">
                  <span className="font-bold font-sans uppercase tracking-wider text-sm text-brand-ink mb-1">Cruelty Free</span>
                  <span className="text-sm text-brand-ink/70 font-sans">Never tested on animals. Always ethical.</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="w-full mt-12 py-16 bg-brand-soft relative border-y border-brand-ink/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="mb-12 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted mb-4 font-sans">
              Why it works
            </p>
            <h2 className="text-3xl md:text-4xl font-normal font-serif text-brand-ink">
              Key Benefits
            </h2>
            <div className="flex items-center justify-center mt-6">
              <div className="h-[1px] w-8 bg-brand-ink/20"></div>
              <span className="mx-4 text-brand-ink/40 text-sm">✦</span>
              <div className="h-[1px] w-8 bg-brand-ink/20"></div>
            </div>
          </motion.div>

          <motion.div
            className="bg-brand-base rounded-sm p-8 lg:p-12 border border-brand-ink/10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            <ul className="space-y-6">
              {product.benefits.map((benefit, index) => (
                <motion.li key={index} variants={fadeInUp} className="flex items-start group">
                  <div className="flex-shrink-0 w-6 h-6 rounded-sm bg-brand-soft flex items-center justify-center mr-6 border border-brand-ink/10 group-hover:bg-brand-ink group-hover:text-brand-base transition-colors text-brand-ink">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm sm:text-base leading-relaxed text-brand-ink/80 font-sans pt-0.5">
                    {benefit}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Detailed Routine Section - for Beauty Creams */}
      {product.detailedHowToUse ? (
        <div className="w-full py-20 bg-brand-soft relative overflow-hidden border-t border-brand-ink/5">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-16"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeInUp}
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted mb-4 font-sans">
                Complete Care
              </p>
              <h2 className="text-3xl md:text-4xl font-normal font-serif text-brand-ink">
                Recommended Routine
              </h2>
              <div className="flex items-center justify-center mt-6">
                <div className="h-[1px] w-8 bg-brand-ink/20"></div>
                <span className="mx-4 text-brand-ink/40 text-sm">✦</span>
                <div className="h-[1px] w-8 bg-brand-ink/20"></div>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {product.detailedHowToUse.map((section, idx) => (
                <motion.div 
                  key={idx} 
                  className="bg-brand-base p-8 md:p-10 rounded-sm border border-brand-ink/10 shadow-sm hover:shadow-md transition-shadow duration-300"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeInUp}
                >
                  <h3 className="text-2xl font-serif text-brand-ink mb-6 flex items-center pb-4 border-b border-brand-ink/10">
                    {section.title}
                  </h3>
                  {section.type === 'list' ? (
                    <ul className="space-y-5 font-sans">
                      {section.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-start group">
                          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-soft text-brand-ink flex items-center justify-center text-xs mr-4 mt-0.5 border border-brand-ink/20 group-hover:bg-brand-ink group-hover:text-brand-base transition-colors font-bold">
                            {itemIdx + 1}
                          </span>
                          <span className="text-brand-ink/80 leading-relaxed text-sm md:text-base">{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="pt-2 h-full flex flex-col justify-center">
                      <p className="text-brand-ink/80 font-sans leading-relaxed text-sm md:text-base bg-brand-soft/50 p-6 rounded-sm border-l-4 border-brand-ink/30 italic">
                        "{section.content}"
                      </p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* How To Use Section - For other products */
        (product.id === 1 || product.id === 6 || product.name.includes('Brightening Cream') || (product.howToUse && product.howToUse.length > 0)) && (
          <div className="w-full py-16 bg-brand-base relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                className="text-center mb-16"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeInUp}
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted mb-4 font-sans">
                  Simple Routine
                </p>
                <h2 className="text-3xl md:text-4xl font-normal font-serif text-brand-ink">
                  How to Use
                </h2>
                <div className="flex items-center justify-center mt-6">
                  <div className="h-[1px] w-8 bg-brand-ink/20"></div>
                  <span className="mx-4 text-brand-ink/40 text-sm">✦</span>
                  <div className="h-[1px] w-8 bg-brand-ink/20"></div>
                </div>
              </motion.div>

              <div className="relative">
                <div className="hidden lg:block absolute top-[140px] left-[15%] right-[15%] h-[1px] bg-brand-ink/10 z-0"></div>
                <motion.div
                  className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8 relative z-10"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={staggerContainer}
                >
                  {product.howToUse && product.howToUse.map((step) => (
                    <motion.div key={step.step} className="flex flex-col items-center text-center group" variants={fadeInUp}>
                      <div className="relative w-[240px] h-[240px] sm:w-[280px] sm:h-[280px] mb-8 rounded-sm bg-brand-base shadow-sm border border-brand-ink/10 overflow-hidden transition-transform duration-500 group-hover:scale-105 flex items-center justify-center">
                        <Image src={step.image} alt={step.title} fill sizes="(max-width: 640px) 240px, 280px" className="object-cover p-2 rounded-sm" />
                      </div>
                      <div className="w-8 h-8 rounded-sm bg-brand-ink text-brand-base flex items-center justify-center text-sm font-bold font-serif mb-4 -mt-12 relative z-20 group-hover:bg-brand-deep transition-colors">
                        {step.step}
                      </div>
                      <div className="px-4 py-2 w-full max-w-[280px]">
                        <h3 className="text-lg font-normal mb-2 font-serif text-brand-ink">{step.title}</h3>
                        <p className="text-sm leading-relaxed text-brand-ink/70 font-sans">{step.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        )
      )}


      {/* Customer Reviews Section */}
      <div className="w-full py-20 bg-brand-soft relative border-t border-brand-ink/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="flex flex-col sm:flex-row justify-between items-center mb-12 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-normal font-serif text-brand-ink">
              Customer Reviews
            </h2>
            <div className="flex items-center gap-3 bg-brand-base px-6 py-3 rounded-sm border border-brand-ink/10">
              <span className="font-serif text-xl text-brand-ink">{product.rating}</span>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                   <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-brand-ink text-brand-ink' : 'text-brand-ink/20'}`} />
                ))}
              </div>
              <span className="text-sm text-brand-muted uppercase tracking-wider ml-2">{product.reviewCount} Reviews</span>
            </div>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            {product.reviews.map((review, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="bg-brand-base rounded-sm p-8 border border-brand-ink/10 transition-shadow duration-300 hover:shadow-sm"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-10 h-10 rounded-sm bg-brand-soft text-brand-ink flex items-center justify-center font-serif text-lg border border-brand-ink/5">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold font-sans text-brand-ink text-sm uppercase tracking-wider">{review.name}</h4>
                    <div className="flex gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'fill-brand-ink text-brand-ink' : 'fill-brand-ink/10 text-brand-ink/10'}`} />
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
        title="Video Testimonials"
        subtitle="See the visible results and hear from our happy customers"
        testimonials={[
          { id: 7, quote: "Whitely has completely transformed my skincare routine! I am obsessed with the results.", videoSrc: "/videos/vid1.mp4" },
          { id: 6, quote: "Excellent products! Highly satisfied with the results and quality.", videoSrc: "/videos/vid2.mp4" },
          { id: 5, quote: "Absolutely love Whitely products! The quality is outstanding and the results speak for themselves.", videoSrc: "/videos/vid3.mp4" },
          { id: 3, quote: "Whitely products transformed my skincare routine. Visible results in just weeks!", videoSrc: "/videos/vid4.mp4" },
          { id: 2, quote: "I'm in love with Whitely! It keeps my skin soft and glowing all day long. Highly recommend!", videoSrc: "/videos/vid5.mp4" }
        ]}
      />


      {/* Product Recommendations (Horizontal Scroll) */}
      <div className="w-full py-20 bg-brand-base relative border-t border-brand-ink/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-normal font-serif text-brand-ink">
              You May Also Like
            </h2>
            <div className="flex items-center justify-center mt-6">
              <div className="h-[1px] w-8 bg-brand-ink/20"></div>
              <span className="mx-4 text-brand-ink/40 text-sm">✦</span>
              <div className="h-[1px] w-8 bg-brand-ink/20"></div>
            </div>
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
            className="flex overflow-x-auto pb-8 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 gap-6 scrollbar-hide snap-x scroll-smooth"
          >
            {products.filter(p => p.name !== product.name).map((recProduct, idx) => (
              <div key={idx} className="w-[280px] sm:w-[320px] flex-shrink-0 snap-start bg-brand-base rounded-sm border border-brand-ink/10 overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col">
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
                    <h3 className="font-normal font-serif text-brand-ink text-lg line-clamp-1 mb-2 group-hover:text-brand-deep transition-colors">
                      {recProduct.name}
                    </h3>
                  </Link>
                  <p className="text-brand-muted text-xs sm:text-sm line-clamp-2 mb-6 flex-1 font-sans">
                    {recProduct.description}
                  </p>
                  <div className="flex items-end justify-between mt-auto">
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
