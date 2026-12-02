'use client'

import { motion } from "framer-motion"
import Image from 'next/image'
import { useState, useRef, useEffect } from 'react'
import { Volume2, VolumeX, Star } from 'lucide-react'
import CurvedUnderline from './CurvedUnderline'

export default function TestimonialSection({
  title,
  subtitle,
  testimonials,
  compact = false,
}) {
  const scrollContainerRef = useRef(null)
  const sectionRef = useRef(null)
  const cardRefs = useRef({})
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(true)
  const [unmutedVideoId, setUnmutedVideoId] = useState(null)
  const videoRefs = useRef({})
  const instagramUrl = 'https://www.instagram.com/whitely.beauty?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=='

  const scroll = (direction) => {
    const container = scrollContainerRef.current
    if (!container) return

    const firstCard = container.querySelector('.testimonial-card')
    if (!firstCard) return

    const cardWidth = firstCard.offsetWidth
    const gap = 24
    const scrollAmount = cardWidth + gap
    const currentScroll = container.scrollLeft
    const newScrollLeft = direction === 'left'
      ? currentScroll - scrollAmount
      : currentScroll + scrollAmount

    container.scrollTo({
      left: Math.max(0, Math.min(newScrollLeft, container.scrollWidth - container.clientWidth)),
      behavior: 'smooth'
    })
  }

  const handleScroll = () => {
    const container = scrollContainerRef.current
    if (!container) return

    const isAtStart = container.scrollLeft <= 10
    setShowLeftArrow(!isAtStart)

    const isAtEnd = container.scrollLeft >= container.scrollWidth - container.clientWidth - 10
    setShowRightArrow(!isAtEnd)
  }

  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    setShowLeftArrow(false)
    handleScroll()

    const handleResize = () => {
      setTimeout(() => handleScroll(), 100)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [testimonials])

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.5
    }

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        const testimonialId = parseInt(entry.target.dataset.testimonialId)
        const video = videoRefs.current[testimonialId]

        if (!video) return

        if (!entry.isIntersecting) {
          if (unmutedVideoId === testimonialId) {
            setUnmutedVideoId(null)
          }
          video.muted = true
          video.pause()
        } else {
          video.play().catch((e) => console.log("Video play failed:", e))
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    Object.values(cardRefs.current).forEach((card) => {
      if (card) observer.observe(card)
    })

    return () => observer.disconnect()
  }, [testimonials, unmutedVideoId])

  const toggleMute = (testimonialId) => {
    if (unmutedVideoId === testimonialId) {
      setUnmutedVideoId(null)
      const video = videoRefs.current[testimonialId]
      if (video) video.muted = true
    } else {
      if (unmutedVideoId !== null) {
        const previousVideo = videoRefs.current[unmutedVideoId]
        if (previousVideo) previousVideo.muted = true
      }
      setUnmutedVideoId(testimonialId)
      const video = videoRefs.current[testimonialId]
      if (video) video.muted = false
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  }

  return (
    <section ref={sectionRef} id="reviews" className={`w-full bg-[#FAF8FC] ${compact ? 'py-8 sm:py-12 border-t border-brand-ink/10' : 'py-12 sm:py-16'}`}>
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header Matching Image 3 */}
        <div className={`text-center ${compact ? 'mb-6 sm:mb-10' : 'mb-10 sm:mb-12'}`}>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold font-serif text-brand-ink tracking-tight">
            {title || 'Watch the Real-Life Results'}
          </h2>
          <CurvedUnderline className="w-28 sm:w-40 h-3 mx-auto mt-2 text-[#6B4E9E]" />
        </div>

        {/* Testimonials Carousel */}
        <div className="relative group">
          {showLeftArrow && (
            <button
              onClick={() => scroll('left')}
              className="absolute left-1 sm:-left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/80 text-white flex items-center justify-center shadow-lg hover:bg-black transition-all"
            >
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          {showRightArrow && (
            <button
              onClick={() => scroll('right')}
              className="absolute right-1 sm:-right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/80 text-white flex items-center justify-center shadow-lg hover:bg-black transition-all"
            >
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}

          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-6 pt-2 snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {testimonials.map((testimonial) => {
              return (
                <motion.div
                  key={testimonial.id}
                  ref={(el) => { if (el) cardRefs.current[testimonial.id] = el }}
                  data-testimonial-id={testimonial.id}
                  className="testimonial-card relative rounded-2xl bg-black shadow-lg flex-shrink-0 w-[78vw] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)] snap-start transition-transform duration-300 hover:scale-[1.02] overflow-hidden"
                  variants={itemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                >
                  <div className="relative aspect-[9/16] w-full bg-gray-900">
                    {testimonial.videoSrc ? (
                      <>
                        <video
                          ref={(el) => { if (el) videoRefs.current[testimonial.id] = el }}
                          src={testimonial.videoSrc}
                          className="h-full w-full object-cover"
                          loop
                          muted={unmutedVideoId !== testimonial.id}
                          playsInline
                          preload="none"
                        />

                        {/* Top Mute/Unmute Pill */}
                        <button
                          onClick={() => toggleMute(testimonial.id)}
                          className="absolute top-3 right-3 z-10 bg-black/60 hover:bg-black backdrop-blur-sm rounded-full p-2 transition-colors duration-300 text-white shadow-md cursor-pointer"
                        >
                          {unmutedVideoId === testimonial.id ? (
                            <Volume2 className="w-4 h-4 text-white" />
                          ) : (
                            <VolumeX className="w-4 h-4 text-white" />
                          )}
                        </button>

                        {/* Play Indicator in center */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/50 backdrop-blur-xs flex items-center justify-center text-white pointer-events-none opacity-80">
                          <svg className="w-6 h-6 fill-white ml-0.5" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      </>
                    ) : (
                      <Image
                        src={testimonial.imageSrc}
                        alt={testimonial.name || 'Testimonial'}
                        fill
                        sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                        className="object-cover"
                      />
                    )}

                    {/* Testimonial text overlay like before */}
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-black/90 via-black/55 to-transparent pointer-events-none flex flex-col justify-end">
                      <div className="flex gap-0.5 mb-1.5 text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <p className="text-white font-serif italic text-xs sm:text-sm leading-relaxed line-clamp-3">
                        &ldquo;{testimonial.quote}&rdquo;
                      </p>
                      {testimonial.name && (
                        <p className="text-white/80 font-sans text-[11px] font-bold uppercase tracking-wider mt-1.5">
                          {testimonial.name}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
