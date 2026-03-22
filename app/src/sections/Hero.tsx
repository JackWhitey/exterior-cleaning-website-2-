import { useEffect, useRef } from 'react'
import { ArrowRight, MessageCircle } from 'lucide-react'

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Entrance animation on load
    const content = contentRef.current
    const image = imageRef.current

    if (content && image) {
      // Set initial states
      content.style.opacity = '0'
      content.style.transform = 'translateX(-40px)'
      image.style.opacity = '0'
      image.style.transform = 'translateY(-50%) scale(0.72) rotate(-6deg)'

      // Animate in
      setTimeout(() => {
        content.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
        content.style.opacity = '1'
        content.style.transform = 'translateX(0)'
      }, 200)

      setTimeout(() => {
        image.style.transition = 'all 1s cubic-bezier(0.16, 1, 0.3, 1)'
        image.style.opacity = '1'
        image.style.transform = 'translateY(-50%) scale(1) rotate(0deg)'
      }, 400)
    }
  }, [])

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen w-full flex items-center overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #E8EEF3 0%, #F4F6F8 60%)',
      }}
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-20 lg:py-0">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
          {/* Left Content */}
          <div ref={contentRef} className="w-full lg:w-[44vw] lg:max-w-xl pt-16 lg:pt-0">
            {/* Eyebrow */}
            <div className="mb-6">
              <span className="text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase text-slate-text">
                Exterior Cleaning • Worthing & West Sussex
              </span>
              <div className="w-[72px] h-[2px] bg-trust-blue mt-3" />
            </div>

            {/* Headline */}
            <h1 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-near-black leading-[0.92] tracking-[-0.02em] uppercase mb-6">
              Clearer<br />Views
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-slate-text leading-relaxed mb-8 max-w-md">
              Windows, gutters, roofs and pressure washing—done neatly, on time, with honest pricing. Professional exterior cleaning for homes and businesses across Worthing and West Sussex.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollToSection('#contact')}
                className="group bg-trust-blue text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-primary-dark transition-all duration-300 shadow-card hover:shadow-card-hover flex items-center justify-center gap-2"
              >
                Get a free quote
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollToSection('#services')}
                className="bg-white text-near-black px-8 py-4 rounded-full text-base font-semibold hover:bg-sky-tone transition-all duration-300 border border-border flex items-center justify-center gap-2"
              >
                See services
              </button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-6 mt-10">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-sm text-slate-text">Fully insured</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-sm text-slate-text">Domestic & commercial</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-sm text-slate-text">Free quotes</span>
              </div>
            </div>
          </div>

          {/* Right Circular Image */}
          <div className="relative w-full lg:w-auto flex justify-center lg:justify-end">
            <div
              ref={imageRef}
              className="relative w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] lg:w-[38vw] lg:h-[38vw] lg:max-w-[520px] lg:max-h-[520px] rounded-full overflow-hidden circle-breathe"
              style={{
                border: '6px solid rgba(255,255,255,0.75)',
                boxShadow: '0 18px 45px rgba(15,23,42,0.10)',
              }}
            >
              <img
                src="/images/hero_window.jpg"
                alt="Professional window cleaning"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 lg:left-8 lg:translate-x-0 bg-white rounded-2xl px-6 py-4 shadow-card">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-trust-blue/10 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-trust-blue" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-near-black">Quick response</p>
                  <p className="text-xs text-slate-text">WhatsApp us anytime</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
