'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { useWhatsApp } from '../hooks/useWhatsApp'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { Menu, Search, User, ShoppingBag, X } from 'lucide-react'

export default function Navbar({ showAnnouncements = true }) {
  const { openWhatsAppModal } = useWhatsApp()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [showSearch, setShowSearch] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  
  const { user, supabase } = useAuth()
  const { cart } = useCart()
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0)

  const adminEmails = (process.env.NEXT_PUBLIC_ADMIN_EMAILS || 'abishek96335451@gmail.com')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean)
  const isAdmin = Boolean(user?.email && adminEmails.includes(user.email.toLowerCase()))

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setShowUserMenu(false)
  }

  const productsList = [
    { name: 'Brightening Cream (80g)', slug: 'whitely-beauty-brightening-cream-80g', image: '/cream-80g-thumbnail.jpeg' },
    { name: 'Brightening Cream (40g)', slug: 'whitely-beauty-brightening-cream-40g', image: '/cream-40g-thumbnail.jpeg' },
    { name: 'Brightening Hand Lotion', slug: 'whitely-beauty-brightening-hand-lotion', image: '/handlotion-thumb.jpeg' },
    { name: 'Lip Mask', slug: 'whitely-beauty-lip-mask', image: '/lipbalm-new.jpeg' },
    { name: 'Whitely Brightening Soap', slug: 'whitely-beauty-brightening-soap', image: '/soap-new.jpeg' },
    { name: 'Sunscreen', slug: 'whitely-beauty-sunscreen', image: '/sunscreen-new2.jpeg' }
  ]

  const generateId = (name) => `product-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`

  const filteredProducts = productsList.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))

  const instagramUrl = 'https://www.instagram.com/whitely.beauty?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=='

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleProductClick = () => {
    setShowSearch(false)
    setIsMenuOpen(false)
    setSearchQuery('')
  }

  return (
    <>
      {/* Main Navigation Bar */}
      <nav 
        className={`sticky top-0 z-50 transition-all duration-300 ease-in-out ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100 py-2.5' 
            : 'bg-white/95 backdrop-blur-sm border-b border-gray-100 py-3 sm:py-3.5'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex items-center justify-between gap-2 lg:gap-8 relative min-h-[40px]">
            {/* Left Mobile Icons: Hamburger Menu + Search */}
            <div className="flex lg:hidden items-center gap-3 flex-shrink-0 z-20">
              <button
                type="button"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-1 text-gray-800 hover:text-[#6B4E9E] transition-colors cursor-pointer"
                aria-label="Open menu"
              >
                {isMenuOpen ? <X className="w-5 h-5 stroke-[1.75]" /> : <Menu className="w-5 h-5 stroke-[1.75]" />}
              </button>
              <button
                type="button"
                onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
                className="p-1 text-gray-800 hover:text-[#6B4E9E] transition-colors cursor-pointer"
                aria-label="Toggle search"
              >
                <Search className="w-5 h-5 stroke-[1.75]" />
              </button>
            </div>

            {/* Logo (Centered on Mobile, Left on Desktop) */}
            <div className="absolute left-1/2 -translate-x-1/2 lg:static lg:transform-none flex-shrink-0 flex items-center z-10">
              <Link href="/" className="group">
                <span className="text-2xl lg:text-3xl font-serif text-brand-ink tracking-tight group-hover:text-brand-deep transition-colors">
                  Whitely
                </span>
              </Link>
            </div>

            {/* Navigation Links - Desktop */}
            <div className="hidden lg:flex items-center space-x-8 xl:space-x-12 font-sans flex-shrink-0 lg:ml-8 xl:ml-16">
              <Link href="/" className="nav-link text-sm uppercase tracking-wider text-brand-ink hover:text-brand-deep transition-colors">
                Home
              </Link>
              <Link href="/#our-products" className="nav-link text-sm uppercase tracking-wider text-brand-ink hover:text-brand-deep transition-colors">
                Products
              </Link>
              <Link href="/benefits" className="nav-link text-sm uppercase tracking-wider text-brand-ink hover:text-brand-deep transition-colors">
                Benefits
              </Link>
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="nav-link text-sm uppercase tracking-wider text-brand-ink hover:text-brand-deep transition-colors">
                Contact Us
              </a>
            </div>

            {/* Search Bar - Desktop */}
            <div className="hidden lg:block relative flex-1 max-w-xs mx-auto pl-4">
              <div className="flex items-center bg-brand-soft border border-brand-ink/10 rounded-sm px-4 py-2 focus-within:border-brand-ink/30 transition-colors">
                <svg className="w-4 h-4 text-brand-muted mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input 
                  type="text"
                  placeholder="Search..."
                  className="bg-transparent text-sm text-brand-ink focus:outline-none w-full placeholder-brand-muted"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                    setShowSearch(true)
                  }}
                  onFocus={() => setShowSearch(true)}
                  onBlur={() => setTimeout(() => setShowSearch(false), 200)}
                />
              </div>

              {/* Search Dropdown Desktop */}
              {showSearch && searchQuery && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-brand-base border border-brand-ink/10 shadow-lg py-2 z-[100] max-h-[400px] overflow-y-auto rounded-sm">
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map((product, idx) => (
                      <Link 
                        key={idx}
                        href={`/products/${product.slug}`}
                        onMouseDown={() => {
                          setShowSearch(false);
                          setSearchQuery('');
                        }}
                        className="flex items-center px-4 py-3 hover:bg-brand-soft transition-colors border-b border-brand-ink/5 last:border-0"
                      >
                        <div className="w-10 h-10 rounded-sm overflow-hidden bg-brand-soft flex-shrink-0 relative border border-brand-ink/5">
                          <Image src={product.image} alt={product.name} fill sizes="40px" className="object-cover" />
                        </div>
                        <div className="ml-4">
                          <span className="block text-sm text-brand-ink font-serif">{product.name}</span>
                          <span className="block text-xs text-brand-muted mt-0.5 font-sans">View details</span>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <div className="px-6 py-4 text-sm text-brand-muted text-center font-sans">
                      No products found matching "{searchQuery}"
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right CTA / Icons */}
            <div className="flex items-center flex-shrink-0 gap-2.5 sm:gap-4 z-20">
              {/* WhatsApp Quick Order button (Desktop/Tablet) */}
              <button
                onClick={() => openWhatsAppModal("Hi Whitely! I would like to place an order.")}
                className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#25D366]/10 text-[#0f6c31] border border-[#25D366]/30 hover:bg-[#25D366] hover:text-white transition-all text-xs font-bold shadow-xs active:scale-95 cursor-pointer"
                aria-label="Order on WhatsApp"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                <span>Quick Order</span>
              </button>

              {/* User Profile / Login (Desktop Only) */}
              <div className="hidden lg:block relative">
                {user ? (
                  <div className="relative">
                    <button 
                      onClick={() => setShowUserMenu(!showUserMenu)}
                      className="flex items-center justify-center w-8 h-8 rounded-full bg-brand-soft border border-brand-ink/15 text-brand-ink text-xs font-semibold hover:bg-[#6B4E9E] hover:text-white transition-colors cursor-pointer"
                      aria-label="Account menu"
                    >
                      {user.user_metadata?.full_name?.charAt(0) || user.email?.charAt(0) || 'U'}
                    </button>
                    {showUserMenu && (
                      <div className="absolute right-0 mt-2 w-48 bg-brand-base shadow-lg border border-brand-ink/10 py-1 z-[100] rounded-xl">
                        <div className="px-4 py-3 border-b border-brand-ink/5">
                          <p className="text-sm font-serif text-brand-ink truncate">
                            {user.user_metadata?.full_name || 'User'}
                          </p>
                          <p className="text-xs text-brand-muted truncate font-sans">{user.email}</p>
                        </div>
                        {isAdmin && (
                          <Link
                            href="/admin"
                            onClick={() => setShowUserMenu(false)}
                            className="block w-full text-left px-4 py-2 text-sm font-semibold text-[#6B4E9E] hover:bg-[#EDE7F6]/60 transition-colors font-sans"
                          >
                            Admin Dashboard
                          </Link>
                        )}
                        <button
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-2 text-sm text-brand-ink hover:bg-brand-soft transition-colors font-sans cursor-pointer"
                        >
                          Sign out
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href="/login"
                    className="p-1.5 text-gray-800 hover:text-[#6B4E9E] transition-colors flex items-center justify-center"
                    aria-label="Sign in"
                  >
                    <User className="w-5 h-5 stroke-[1.75]" />
                  </Link>
                )}
              </div>

              {/* Shopping Bag / Cart Icon with Circular Black Badge */}
              <Link href="/cart" className="relative p-1.5 text-gray-800 hover:text-[#6B4E9E] transition-colors" aria-label="View Cart">
                <ShoppingBag className="w-5 h-5 stroke-[1.75]" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center min-w-[16px] h-4 px-1 text-[10px] font-bold text-white bg-black rounded-full leading-none">
                    {cartItemCount}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Mobile Search Bar Drawer */}
          {isMobileSearchOpen && (
            <div className="lg:hidden pt-3 pb-1 border-t border-gray-100 mt-2.5">
              <div className="flex items-center bg-[#FAF8FC] border border-gray-200 rounded-xl px-3.5 py-2">
                <Search className="w-4 h-4 text-gray-400 mr-2.5 shrink-0" />
                <input
                  type="text"
                  placeholder="Search Whitely products..."
                  className="bg-transparent text-sm text-gray-900 focus:outline-none w-full placeholder-gray-400"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-gray-400 hover:text-gray-700 p-0.5 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              {searchQuery && (
                <div className="mt-2 bg-white border border-gray-100 rounded-xl shadow-md overflow-hidden max-h-[260px] overflow-y-auto">
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map((product, idx) => (
                      <Link
                        key={idx}
                        href={`/products/${product.slug}`}
                        onClick={() => {
                          setIsMobileSearchOpen(false)
                          setSearchQuery('')
                        }}
                        className="flex items-center px-3.5 py-2.5 hover:bg-[#FAF8FC] border-b border-gray-100 last:border-0"
                      >
                        <div className="w-9 h-9 rounded-lg overflow-hidden bg-[#FAF8FC] relative shrink-0 border border-gray-100">
                          <Image src={product.image} alt={product.name} fill sizes="36px" className="object-cover" />
                        </div>
                        <span className="ml-3 text-sm text-gray-900 font-sans font-medium">{product.name}</span>
                      </Link>
                    ))
                  ) : (
                    <p className="px-4 py-3 text-xs text-gray-500 text-center font-sans">
                      No products found
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* Announcement bar below navbar */}
      {showAnnouncements && (
      <div className="w-full py-2 overflow-hidden relative bg-brand-ink">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-[shimmer_2s_infinite] pointer-events-none"></div>
        <div className="overflow-hidden w-full flex items-center">
          <div className="animate-marquee-banner flex items-center whitespace-nowrap">
            {[1, 2].map((group) => (
              <div key={group} className="flex items-center space-x-8 pr-8">
                <span className="text-brand-base font-medium text-xs sm:text-sm uppercase flex items-center font-sans tracking-widest">
                  <span className="mr-2 text-brand-pale opacity-80">✦</span>
                  DERMATOLOGIST APPROVED & DOCTOR PRESCRIBED
                </span>
                <span className="text-brand-base font-medium text-xs sm:text-sm uppercase flex items-center font-sans tracking-widest">
                  <span className="mr-2 text-brand-pale opacity-80">✦</span>
                  100% CLINICALLY TESTED & SKIN-BARRIER SAFE
                </span>
                <span className="text-brand-base font-medium text-xs sm:text-sm uppercase flex items-center font-sans tracking-widest">
                  <span className="mr-2 text-brand-pale opacity-80">✦</span>
                  ORDER NOW ONLINE TO GET SPECIAL DISCOUNT
                </span>
                <span className="text-brand-base font-medium text-xs sm:text-sm uppercase flex items-center font-sans tracking-widest">
                  <span className="mr-2 text-brand-pale opacity-80">✦</span>
                  CERTIFIED COSMETIC MANUFACTURING
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      )}

      {/* Mobile Menu - Slide-in from Left Drawer */}
      <div 
        className={`lg:hidden fixed inset-0 z-[100] bg-brand-ink/20 backdrop-blur-sm transition-opacity duration-300 ${
          isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMenuOpen(false)}
      />
      <div 
        className={`lg:hidden fixed top-0 left-0 h-full w-[280px] bg-brand-base shadow-2xl transition-transform duration-300 ease-in-out z-[101] rounded-r-sm flex flex-col ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-5 border-b border-brand-ink/10 shrink-0">
          <span className="font-serif text-xl text-brand-ink">Menu</span>
          <button onClick={() => setIsMenuOpen(false)} className="text-brand-muted hover:text-brand-ink">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto py-4 bg-brand-base">
          <div className="flex flex-col space-y-1 px-4 font-sans uppercase tracking-wider text-sm">
            <Link href="/" className="py-3 px-2 text-brand-ink hover:bg-brand-soft rounded-sm transition-colors" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link href="/#our-products" className="py-3 px-2 text-brand-ink hover:bg-brand-soft rounded-sm transition-colors" onClick={() => setIsMenuOpen(false)}>Products</Link>
            <Link href="/benefits" className="py-3 px-2 text-brand-ink hover:bg-brand-soft rounded-sm transition-colors" onClick={() => setIsMenuOpen(false)}>Benefits</Link>
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="py-3 px-2 text-brand-ink hover:bg-brand-soft rounded-sm transition-colors" onClick={() => setIsMenuOpen(false)}>Contact Us</a>
            {isAdmin && (
              <Link href="/admin" className="py-3 px-2 text-[#6B4E9E] font-semibold hover:bg-[#EDE7F6]/60 rounded-sm transition-colors" onClick={() => setIsMenuOpen(false)}>
                Admin Dashboard
              </Link>
            )}
          </div>
        </div>

        <div className="p-4 border-t border-brand-ink/10 bg-brand-soft shrink-0">
          {user ? (
            <button 
              onClick={() => {
                handleLogout();
                setIsMenuOpen(false);
              }}
              className="w-full text-center font-medium py-3 px-4 border border-brand-ink text-brand-ink hover:bg-brand-ink hover:text-brand-base rounded-sm transition-colors text-sm uppercase tracking-wider"
            >
              Sign Out ({user.user_metadata?.full_name || 'User'})
            </button>
          ) : (
            <Link 
              href="/login" 
              className="block w-full text-center font-medium py-3 px-4 bg-brand-deep text-brand-base hover:bg-brand-ink rounded-sm transition-colors text-sm uppercase tracking-wider" 
              onClick={() => setIsMenuOpen(false)}
            >
              Sign In / Register
            </Link>
          )}
        </div>
      </div>

      {/* Secondary Announcement Bar */}
      {showAnnouncements && (
      <a href="#our-products" className="hidden sm:block w-full bg-brand-soft border-b border-brand-ink/10 py-2.5 px-4 relative cursor-pointer hover:bg-brand-pale transition-colors group">
        <div className="max-w-[1400px] mx-auto w-full flex items-center justify-between">
          <div className="flex items-center text-brand-ink text-xs font-sans tracking-wide pl-12 uppercase">
            <span className="mr-3 opacity-60">✦</span>
            New Launch! Whitely Products &ndash; 100% Natural | Visible Results
          </div>
          <span className="text-brand-ink font-medium transition-transform group-hover:translate-x-1 pr-12 text-sm">→</span>
        </div>
      </a>
      )}
    </>
  )
}
