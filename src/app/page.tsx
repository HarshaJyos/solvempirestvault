'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const problems = [
  {
    id: 1,
    title: "Small Clinics Lose Patients Due to Long Wait Times",
    who: "Tier-2/3 Doctors",
    pain: "Manual queues & scheduling chaos",
    pay: "₹1k–3k/month",
    test: "WhatsApp booking MVP"
  },
  {
    id: 2,
    title: "Students Can't Find Real Internships",
    who: "Engineering students",
    pain: "Fake listings & unpaid work",
    pay: "₹499–1999",
    test: "Curated Notion vault"
  },
  {
    id: 3,
    title: "Local Gyms Struggle With Retention",
    who: "Small gym owners",
    pain: "No engagement system",
    pay: "₹2k–5k/month",
    test: "SMS reminder automation"
  },
  {
    id: 4,
    title: "Farmers Lack Direct Market Access",
    who: "Small farmers",
    pain: "Middlemen margins",
    pay: "Commission model",
    test: "WhatsApp buyer group"
  },
  {
    id: 5,
    title: "Parents Need Child Skill Tracking",
    who: "Urban parents",
    pain: "No structured progress",
    pay: "₹999/month",
    test: "Google Sheet + PDF report"
  },
  {
    id: 6,
    title: "Restaurant Owners Waste Food Daily",
    who: "Small restaurant owners",
    pain: "No inventory tracking",
    pay: "₹1.5k–4k/month",
    test: "Simple Excel template"
  },
  {
    id: 7,
    title: "Freelancers Struggle With Client Payments",
    who: "Indian freelancers",
    pain: "Late payments & disputes",
    pay: "2-5% transaction fee",
    test: "Escrow WhatsApp bot"
  },
  {
    id: 8,
    title: "Tutors Can't Scale Their Teaching",
    who: "Home tutors",
    pain: "Limited to local students",
    pay: "₹599–2999/month",
    test: "Zoom + PDF notes"
  }
]

const colorSchemes = [
  { primary: '#FF6B6B', bg: 'rgba(255, 107, 107, 0.12)', glow: 'rgba(255, 107, 107, 0.3)' },
  { primary: '#4ECDC4', bg: 'rgba(78, 205, 196, 0.12)', glow: 'rgba(78, 205, 196, 0.3)' },
  { primary: '#A78BFA', bg: 'rgba(167, 139, 250, 0.12)', glow: 'rgba(167, 139, 250, 0.3)' },
  { primary: '#F472B6', bg: 'rgba(244, 114, 182, 0.12)', glow: 'rgba(244, 114, 182, 0.3)' },
  { primary: '#34D399', bg: 'rgba(52, 211, 153, 0.12)', glow: 'rgba(52, 211, 153, 0.3)' },
  { primary: '#FB923C', bg: 'rgba(251, 146, 60, 0.12)', glow: 'rgba(251, 146, 60, 0.3)' },
  { primary: '#38BDF8', bg: 'rgba(56, 189, 248, 0.12)', glow: 'rgba(56, 189, 248, 0.3)' },
  { primary: '#E879F9', bg: 'rgba(232, 121, 249, 0.12)', glow: 'rgba(232, 121, 249, 0.3)' }
]

export default function Home() {
  // We duplicate the items to create an infinite loop effect
  // [Original] [Original] [Original] - we start in the middle set
  const extendedProblems = [...problems, ...problems, ...problems]
  const totalItems = problems.length

  const [currentIndex, setCurrentIndex] = useState(totalItems) // Start at the beginning of the middle set
  const [cardsToShow, setCardsToShow] = useState(3)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  const transitionDuration = 600

  useEffect(() => {
    const handleResize = () => {
      // Adjusted breakpoints for better responsiveness
      if (window.innerWidth < 640) {
        setCardsToShow(1)
      } else if (window.innerWidth < 1024) {
        setCardsToShow(2)
      } else if (window.innerWidth < 1536) {
        setCardsToShow(3)
      } else {
        setCardsToShow(4) // Show 4 cards on very large screens
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Handle infinite scroll reset
  useEffect(() => {
    if (!isTransitioning) {
      // If we are at the start of the first set, jump to start of middle set
      if (currentIndex < totalItems) {
        setCurrentIndex(currentIndex + totalItems)
      }
      // If we are at the start of the third set (or further), jump back to middle set
      else if (currentIndex >= totalItems * 2) {
        setCurrentIndex(currentIndex - totalItems)
      }
    }
  }, [currentIndex, isTransitioning, totalItems])


  const handleNext = useCallback(() => {
    if (!isTransitioning) {
      setIsTransitioning(true)
      setCurrentIndex(prev => prev + 1)
      setTimeout(() => setIsTransitioning(false), transitionDuration)
    }
  }, [isTransitioning, transitionDuration])

  const handlePrev = useCallback(() => {
    if (!isTransitioning) {
      setIsTransitioning(true)
      setCurrentIndex(prev => prev - 1)
      setTimeout(() => setIsTransitioning(false), transitionDuration)
    }
  }, [isTransitioning, transitionDuration])

  // Auto-scroll
  useEffect(() => {
    let interval: NodeJS.Timeout

    if (!isPaused) {
      interval = setInterval(() => {
        handleNext()
      }, 4000) // Scroll every 4 seconds
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isPaused, handleNext])


  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden font-sans relative">
      {/* Background Flag - Full Page Coverage */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        {/* Indian Flag SVG Pattern */}
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="flagGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#FF9933', stopOpacity: 0.15 }} />
              <stop offset="33.33%" style={{ stopColor: '#FFFFFF', stopOpacity: 0.08 }} />
              <stop offset="66.66%" style={{ stopColor: '#138808', stopOpacity: 0.15 }} />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#flagGradient)" />
        </svg>

        {/* Ashoka Chakra subtle pattern */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle, transparent 40%, #000 100%),
                             repeating-conic-gradient(from 0deg at 50% 50%, 
                             #000B5C 0deg, #000B5C 15deg, transparent 15deg, transparent 30deg)`,
            backgroundSize: '100% 100%',
            borderRadius: '50%'
          }}
        />

        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/85 to-black/95"></div>

        {/* Subtle animated gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-green-600/5 animate-pulse" style={{ animationDuration: '8s' }}></div>
      </div>

      {/* Header */}
      <header className="relative z-10 pt-16 pb-8 px-4 md:px-8 max-w-[1400px] mx-auto text-center md:text-left">
        {/* Made in India Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500/10 via-white/5 to-green-600/10 border border-white/10 rounded-full mb-6 backdrop-blur-sm shadow-lg hover:from-orange-500/15 hover:to-green-600/15 transition-all duration-300">
          <span className="text-2xl animate-bounce">🇮🇳</span>
          <span className="text-sm font-medium bg-gradient-to-r from-orange-400 via-white to-green-400 bg-clip-text text-transparent">Made in India</span>
        </div>

        {/* Main Title with Indian Flag Colors */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-4 tracking-tight leading-tight">
          <span className="bg-gradient-to-r from-orange-400 via-white to-green-500 bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(255,153,51,0.3)]">
            India Startup Vault
          </span>
        </h1>

        <p className="text-lg text-white/60 max-w-2xl mx-auto md:mx-0 leading-relaxed font-light">
          Curated problems validated by real market research, waiting for your solution.
        </p>
      </header>

      {/* Carousel */}
      <div
        className="relative z-10 w-full max-w-[1920px] mx-auto pb-24"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="relative overflow-hidden py-12">
          {/* Track */}
          <div
            className="flex items-stretch"
            style={{
              transform: `translateX(-${currentIndex * (100 / cardsToShow)}%)`,
              transition: isTransitioning ? `transform ${transitionDuration}ms cubic-bezier(0.25, 1, 0.5, 1)` : 'none'
            }}
          >
            {extendedProblems.map((problem, index) => {
              // Calculate the original index to get the correct color scheme
              const originalIndex = index % totalItems
              const scheme = colorSchemes[originalIndex % colorSchemes.length]

              return (
                <div
                  key={`${problem.id}-${index}`}
                  className="flex-shrink-0 px-3 transition-all duration-300 h-full"
                  style={{ width: `${100 / cardsToShow}%` }}
                >
                  <div className="group relative h-full cursor-pointer perspective-1000">
                    {/* Card */}
                    <div
                      className="relative h-full bg-white/[0.04] border border-white/[0.08] rounded-3xl p-6 md:p-8 transition-all duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-white/[0.06] group-hover:-translate-y-2 group-hover:border-white/[0.15] backdrop-blur-md overflow-hidden flex flex-col"
                      style={{
                        boxShadow: '0 20px 60px -15px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.02) inset'
                      }}
                    >
                      {/* Gradient border on hover */}
                      <div
                        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                        style={{
                          background: `linear-gradient(135deg, ${scheme.primary} 0%, transparent 100%)`,
                          padding: '1px',
                          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                          WebkitMaskComposite: 'xor',
                          maskComposite: 'exclude'
                        }}
                      ></div>

                      {/* Inner Glow */}
                      <div
                        className="absolute -top-[200px] -right-[200px] w-[400px] h-[400px] rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-700 blur-3xl pointer-events-none"
                        style={{ background: scheme.primary }}
                      ></div>

                      {/* Number badge */}
                      <div className="flex justify-between items-start mb-6">
                        <div
                          className="inline-block px-4 py-1.5 rounded-lg text-xs font-bold tracking-wide shadow-sm"
                          style={{
                            color: scheme.primary,
                            backgroundColor: scheme.bg,
                            border: `1px solid ${scheme.primary}20`
                          }}
                        >
                          #{String(problem.id).padStart(3, '0')}
                        </div>
                        <div className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-white/60 transition-colors"></div>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl md:text-2xl font-bold mb-6 flex-grow leading-tight text-white/95 group-hover:text-white transition-colors">
                        {problem.title}
                      </h3>

                      {/* Meta information */}
                      <div className="space-y-4 relative z-10 mt-auto">
                        <div className="flex gap-4 items-baseline group/item hover:bg-white/[0.03] -mx-4 px-4 py-2 rounded-lg transition-colors">
                          <span className="text-[11px] font-bold text-white/40 uppercase tracking-wider min-w-[50px] md:min-w-[60px]">
                            Who
                          </span>
                          <span className="text-sm md:text-[14px] text-white/85 font-medium leading-snug">
                            {problem.who}
                          </span>
                        </div>

                        <div className="flex gap-4 items-baseline group/item hover:bg-white/[0.03] -mx-4 px-4 py-2 rounded-lg transition-colors">
                          <span className="text-[11px] font-bold text-white/40 uppercase tracking-wider min-w-[50px] md:min-w-[60px]">
                            Pain
                          </span>
                          <span className="text-sm md:text-[14px] text-white/85 font-medium leading-snug">
                            {problem.pain}
                          </span>
                        </div>

                        <div className="flex gap-4 items-baseline group/item hover:bg-white/[0.03] -mx-4 px-4 py-2 rounded-lg transition-colors">
                          <span className="text-[11px] font-bold text-white/40 uppercase tracking-wider min-w-[50px] md:min-w-[60px]">
                            Pay
                          </span>
                          <span
                            className="text-sm md:text-[15px] font-bold"
                            style={{ color: scheme.primary }}
                          >
                            {problem.pay}
                          </span>
                        </div>

                        <div className="flex gap-4 items-baseline group/item hover:bg-white/[0.03] -mx-4 px-4 py-2 rounded-lg transition-colors">
                          <span className="text-[11px] font-bold text-white/40 uppercase tracking-wider min-w-[50px] md:min-w-[60px]">
                            Test
                          </span>
                          <span className="text-sm md:text-[14px] text-white/85 font-medium leading-snug">
                            {problem.test}
                          </span>
                        </div>
                      </div>

                      {/* Hover glow effect */}
                      <div
                        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl -z-10"
                        style={{
                          background: `radial-gradient(circle at 50% 100%, ${scheme.glow}, transparent 60%)`
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Navigation buttons */}
        <div className="flex justify-center items-center gap-6 mt-4">
          <button
            onClick={handlePrev}
            className="group w-12 h-12 md:w-14 md:h-14 rounded-full border border-white/10 bg-white/[0.04] flex items-center justify-center text-white/60 transition-all duration-300 hover:bg-white/10 hover:border-white/30 hover:text-white hover:scale-110 active:scale-95 backdrop-blur-sm shadow-lg"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 group-hover:-translate-x-0.5 transition-transform" />
          </button>

          {/* Progress dots */}
          <div className="flex justify-center gap-2 h-2 items-center px-4 hidden md:flex">
            {problems.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  if (!isTransitioning) {
                    setIsTransitioning(true)
                    setCurrentIndex(i + totalItems)
                    setTimeout(() => setIsTransitioning(false), transitionDuration)
                  }
                }}
                className={`h-1.5 rounded-full transition-all duration-500 ease-out ${(currentIndex % totalItems) === i
                  ? 'w-8 bg-gradient-to-r from-orange-400 to-green-500 shadow-[0_0_10px_rgba(255,153,51,0.5)]'
                  : 'w-1.5 bg-white/20 hover:bg-white/40 hover:w-3'
                  }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="group w-12 h-12 md:w-14 md:h-14 rounded-full border border-white/10 bg-white/[0.04] flex items-center justify-center text-white/60 transition-all duration-300 hover:bg-white/10 hover:border-white/30 hover:text-white hover:scale-110 active:scale-95 backdrop-blur-sm shadow-lg"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 text-center py-12 px-8 border-t border-white/[0.05] bg-black/50 backdrop-blur-md">
        <p className="text-sm text-white/30 hover:text-white/50 transition-colors cursor-default">
          Built in public · Every problem is an opportunity
        </p>
      </footer>
    </div>
  )
}