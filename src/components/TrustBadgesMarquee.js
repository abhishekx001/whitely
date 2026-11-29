'use client'

import { 
  ShieldCheck, 
  Stethoscope, 
  Sparkles, 
  Award, 
  FlaskConical, 
  Heart, 
  Leaf, 
  CheckCircle2 
} from 'lucide-react'

export default function TrustBadgesMarquee() {
  const badges = [
    {
      title: 'Dermatologist Approved',
      icon: ShieldCheck,
    },
    {
      title: 'Doctor Prescribed',
      icon: Stethoscope,
    },
    {
      title: 'Dermatologically Tested',
      icon: Sparkles,
    },
    {
      title: 'Cosmetic Manufacturing Certified',
      icon: Award,
    },
    {
      title: 'Clinically Proven Efficacy',
      icon: FlaskConical,
    },
    {
      title: '100% Skin-Barrier Safe',
      icon: Leaf,
    },
    {
      title: 'Cruelty-Free & Ethical',
      icon: Heart,
    },
    {
      title: 'Non-Comedogenic Formula',
      icon: CheckCircle2,
    },
  ]

  return (
    <section className="relative w-full py-6 sm:py-8 bg-brand-base border-y border-brand-ink/10 overflow-hidden select-none">
      {/* Side gradient scrims for smooth fade */}
      <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-r from-brand-base to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-l from-brand-base to-transparent z-10 pointer-events-none" />

      <div className="overflow-hidden w-full flex items-center">
        <div className="animate-marquee-smooth flex items-center gap-4 sm:gap-6">
          {/* First set */}
          {badges.map((badge, index) => {
            const Icon = badge.icon
            return (
              <div
                key={`badge-1-${index}`}
                className="flex items-center gap-3 sm:gap-3.5 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full bg-brand-base border border-brand-ink/15 shadow-[0_2px_10px_rgba(26,22,37,0.04)] hover:shadow-md hover:border-brand-deep/30 transition-all duration-300 shrink-0 group"
              >
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-brand-ink text-brand-base flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                  <Icon className="w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-[2]" />
                </div>
                <span className="text-xs sm:text-sm font-semibold tracking-wide text-brand-ink font-sans whitespace-nowrap">
                  {badge.title}
                </span>
              </div>
            )
          })}

          {/* Duplicate set for seamless continuous marquee */}
          {badges.map((badge, index) => {
            const Icon = badge.icon
            return (
              <div
                key={`badge-2-${index}`}
                className="flex items-center gap-3 sm:gap-3.5 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full bg-brand-base border border-brand-ink/15 shadow-[0_2px_10px_rgba(26,22,37,0.04)] hover:shadow-md hover:border-brand-deep/30 transition-all duration-300 shrink-0 group"
              >
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-brand-ink text-brand-base flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                  <Icon className="w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-[2]" />
                </div>
                <span className="text-xs sm:text-sm font-semibold tracking-wide text-brand-ink font-sans whitespace-nowrap">
                  {badge.title}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
