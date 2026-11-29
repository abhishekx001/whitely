'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { products } from '../../data/products'
import { useWhatsApp } from '../../hooks/useWhatsApp'
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react'

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart, loading } = useCart()
  const { user } = useAuth()
  const { openWhatsAppModal } = useWhatsApp()
  
  const generateId = (name) => (name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

  const resolveProduct = (item) => {
    const name = (item.product_name || '').toLowerCase()
    const slug = (item.product_slug || '').toLowerCase()

    // 1. 80g Cream (any cream not 40g, or mentioning 80)
    if ((name.includes('cream') && !name.includes('40')) || slug.includes('80g') || name.includes('80') || slug.includes('80')) {
      const p = products.find(p => p.slug?.includes('80g')) || products[0]
      return {
        ...p,
        resolvedPrice: 1599,
        resolvedMrp: 1800,
        image: p?.images?.[0] || p?.image || '/cream-80g-thumbnail.jpeg'
      }
    }

    // 2. 40g Cream
    if (name.includes('40') || slug.includes('40')) {
      const p = products.find(p => p.slug?.includes('40g')) || products[1]
      return {
        ...p,
        resolvedPrice: 999,
        resolvedMrp: 1200,
        image: p?.images?.[0] || p?.image || '/cream-40g-thumbnail.jpeg'
      }
    }

    // 3. Hand Lotion
    if (name.includes('lotion') || slug.includes('lotion') || name.includes('hand')) {
      const p = products.find(p => p.slug?.includes('lotion'))
      return {
        ...p,
        resolvedPrice: 999,
        resolvedMrp: 1200,
        image: p?.images?.[0] || p?.image || '/handlotion-thumb.jpeg'
      }
    }

    // 4. Lip Mask
    if (name.includes('lip') || slug.includes('lip')) {
      const p = products.find(p => p.slug?.includes('lip'))
      return {
        ...p,
        resolvedPrice: 599,
        resolvedMrp: 799,
        image: p?.images?.[0] || p?.image || '/lipbalm-thumb.jpeg'
      }
    }

    // 5. Sunscreen
    if (name.includes('sunscreen') || slug.includes('sunscreen') || name.includes('sun')) {
      const p = products.find(p => p.slug?.includes('sunscreen'))
      return {
        ...p,
        resolvedPrice: 599,
        resolvedMrp: 799,
        image: p?.images?.[0] || p?.image || '/sunscreen-new2.jpeg'
      }
    }

    // 6. Soap
    if (name.includes('soap') || slug.includes('soap')) {
      const p = products.find(p => p.slug?.includes('soap'))
      return {
        ...p,
        resolvedPrice: 299,
        resolvedMrp: 399,
        image: p?.images?.[0] || p?.image || '/soap-new.jpeg'
      }
    }

    // Fallback matching
    const matched = products.find(p => 
      p.name?.toLowerCase() === name || 
      p.slug === slug ||
      generateId(p.name) === slug
    ) || products[0]

    const numPrice = parseInt(String(matched?.price || item.price || 0).replace(/[^0-9]/g, ''), 10) || 0
    const numMrp = parseInt(String(matched?.mrp || item.mrp || 0).replace(/[^0-9]/g, ''), 10) || 0

    return {
      ...matched,
      resolvedPrice: numPrice <= 1 ? 1599 : numPrice,
      resolvedMrp: numMrp <= 1 ? 1800 : numMrp,
      image: matched?.images?.[0] || matched?.image || '/cream-80g-thumbnail.jpeg'
    }
  }

  // Hydrate cart items with product details from static data
  const cartItems = cart.map(item => {
    const details = resolveProduct(item)
    return {
      ...item,
      image: details.image,
      price: details.resolvedPrice,
      mrp: details.resolvedMrp,
    }
  })

  const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0)

  const handleCheckout = () => {
    if (cartItems.length === 0) return

    let message = "Hi, I'd like to enquire about the following products:\n\n"
    cartItems.forEach((item, idx) => {
      message += `${idx + 1}. ${item.product_name} x ${item.quantity}\n`
    })
    message += "\nPlease share pricing and availability."
    
    // Open country selector with this message
    openWhatsAppModal(message)
    
    // Optionally clear cart? The user might want to keep it until confirmed, 
    // but the spec mentioned considering it. We'll leave it for now to avoid data loss.
  }

  if (!user) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 bg-brand-soft">
        <div className="bg-brand-base p-8 rounded-sm shadow-sm border border-brand-ink/10 max-w-md w-full text-center">
          <ShoppingBag className="w-16 h-16 text-brand-ink mx-auto mb-4 opacity-50" />
          <h2 className="text-2xl font-normal font-serif text-brand-ink mb-2">Sign in to view cart</h2>
          <p className="text-brand-muted mb-6 font-sans">You need to be logged in to save and checkout your items.</p>
          <Link 
            href="/login?redirect=/cart"
            className="inline-flex w-full justify-center py-3 px-4 border border-brand-ink/20 rounded-sm shadow-sm text-sm font-semibold text-brand-base bg-brand-deep hover:bg-brand-ink transition-colors uppercase tracking-wider"
          >
            Sign In
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-brand-soft py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <h1 className="text-3xl md:text-4xl font-normal font-serif text-brand-ink">Your Cart</h1>
          <span className="text-sm font-sans text-brand-muted mt-2 uppercase tracking-wider">{cartItems.length} items</span>
        </div>
        
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-10 h-10 border-2 border-brand-ink border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : cartItems.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-brand-base rounded-sm p-12 text-center border border-brand-ink/10 shadow-sm"
          >
            <ShoppingBag className="w-16 h-16 text-brand-ink/20 mx-auto mb-6" />
            <h2 className="text-2xl font-normal font-serif text-brand-ink mb-3">Your cart is empty</h2>
            <p className="text-brand-muted mb-8 font-sans">Looks like you haven't added any products yet.</p>
            <Link 
              href="/#our-products"
              className="inline-flex px-8 py-3 rounded-sm text-brand-base font-semibold bg-brand-deep hover:bg-brand-ink transition-colors uppercase tracking-wider text-sm shadow-sm"
            >
              Start Shopping
            </Link>
          </motion.div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Cart Items List */}
            <div className="flex-1 space-y-4">
              <AnimatePresence>
                {cartItems.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
                    transition={{ duration: 0.3 }}
                    className="bg-brand-base p-4 sm:p-6 rounded-sm border border-brand-ink/10 shadow-sm flex flex-col sm:flex-row gap-6 items-center"
                  >
                    {/* Product Image */}
                    <Link href={`/products/${item.product_slug}`} className="relative w-24 h-24 sm:w-32 sm:h-32 bg-brand-soft rounded-sm overflow-hidden flex-shrink-0 border border-brand-ink/5">
                      <Image src={item.image} alt={item.product_name} fill sizes="(max-width: 640px) 96px, 128px" className="object-cover" />
                    </Link>
                    
                    {/* Product Details */}
                    <div className="flex-1 text-center sm:text-left flex flex-col justify-between h-full w-full">
                      <Link href={`/products/${item.product_slug}`}>
                        <h3 className="font-normal font-serif text-brand-ink text-lg hover:text-brand-deep transition-colors">
                          {item.product_name}
                        </h3>
                      </Link>
                      
                      <div className="flex flex-col sm:flex-row items-center justify-between sm:justify-start mt-4 sm:mt-auto gap-4 sm:gap-8">
                        <div className="flex items-center border border-brand-ink/20 rounded-sm overflow-hidden bg-brand-soft/50">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-10 h-10 flex items-center justify-center text-brand-ink hover:bg-brand-ink hover:text-brand-base transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-12 text-center font-bold text-brand-ink font-sans bg-brand-base h-10 leading-[40px]">
                            {item.quantity}
                          </span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-10 h-10 flex items-center justify-center text-brand-ink hover:bg-brand-ink hover:text-brand-base transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        
                        <div className="text-center sm:text-right">
                          <p className="text-xl font-normal font-serif text-brand-ink">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                          {item.mrp > item.price && (
                            <p className="text-xs text-brand-muted line-through">₹{(item.mrp * item.quantity).toLocaleString('en-IN')}</p>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    {/* Remove Button */}
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="absolute top-4 right-4 sm:relative sm:top-0 sm:right-0 p-2 text-brand-muted hover:text-brand-base hover:bg-brand-ink rounded-sm transition-colors border border-transparent hover:border-brand-ink/20"
                      title="Remove item"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            
            {/* Order Summary */}
            <div className="w-full lg:w-80 flex-shrink-0">
              <div className="bg-brand-base rounded-sm p-6 sm:p-8 border border-brand-ink/10 shadow-sm sticky top-28">
                <h2 className="text-xl font-normal font-serif text-brand-ink mb-6">Order Summary</h2>
                
                <div className="space-y-4 font-sans text-sm mb-6 pb-6 border-b border-brand-ink/10">
                  <div className="flex justify-between text-brand-ink/80">
                    <span>Subtotal</span>
                    <span className="font-semibold text-brand-ink">₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-brand-ink/80">
                    <span>Shipping</span>
                    <span className="text-brand-ink font-medium">Calculated on WhatsApp</span>
                  </div>
                </div>
                
                <div className="flex justify-between font-normal text-xl text-brand-ink mb-8 font-serif">
                  <span>Total</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                
                <button 
                  onClick={handleCheckout}
                  className="w-full flex items-center justify-center gap-2.5 py-4 px-4 rounded-xl text-brand-base font-semibold bg-brand-ink hover:bg-brand-deep transition-all duration-300 text-sm shadow-md hover:shadow-lg cursor-pointer active:scale-[0.98]"
                >
                  <svg className="w-4 h-4 text-[#25D366] fill-current" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  <span>Buy Now • Order on WhatsApp</span>
                </button>
                
                <p className="mt-4 text-[10px] text-center text-brand-muted font-sans leading-relaxed uppercase tracking-wider">
                  You will be redirected to WhatsApp to confirm availability, shipping details, and complete your order.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
