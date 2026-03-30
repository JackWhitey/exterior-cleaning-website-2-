import { useEffect, useRef } from 'react'
import { ArrowRight, CheckCircle2, Clock3, MessageCircle, PhoneCall } from 'lucide-react'
import BrandLogo from '../components/BrandLogo'

const serviceHighlights = [
  {
    title: 'Window cleaning',
    description: 'Regular or one-off visits with a tidy, streak-free finish.',
  },
  {
    title: 'Gutter clearing',
    description: 'Debris removal and flow checks to keep everything moving.',
  },
  {
    title: 'Pressure washing',
    description: 'Driveways, patios and paths restored with care.',
  },
  {
    title: 'Fascia and soffits',
    description: 'Brighten tired exteriors and sharpen kerb appeal.',
  },
]

const trustPoints = ['Fully insured', 'Domestic and commercial', 'Free quotes']

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Entrance animation on load
    const content = contentRef.current
    const panel = panelRef.current

    if (content && panel) {
      content.style.opacity = '0'
      content.style.transform = 'translateY(24px)'
      panel.style.opacity = '0'
      panel.style.transform = 'translateY(32px) scale(0.98)'

      setTimeout(() => {
        content.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
        content.style.opacity = '1'
        content.style.transform = 'translateY(0)'
      }, 200)

      setTimeout(() => {
        panel.style.transition = 'all 1s cubic-bezier(0.16, 1, 0.3, 1)'
        panel.style.opacity = '1'
        panel.style.transform = 'translateY(0) scale(1)'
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
      className="relative min-h-screen w-full overflow-hidden pt-32 sm:pt-36 lg:pt-40"
      style={{
        background: 'linear-gradient(180deg, #F5F7FA 0%, #EAF2F8 44%, #F7FAFC 100%)',
      }}
    >
      <div className="pointer-events-none absolute inset-x-0 top-20 h-[32rem] bg-[radial-gradient(circle_at_top_left,_rgba(59,110,145,0.16),_transparent_42%),radial-gradient(circle_at_80%_30%,_rgba(31,168,196,0.14),_transparent_28%)]" />
      <div className="pointer-events-none absolute -left-24 top-56 h-64 w-64 rounded-full bg-trust-blue/10 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-32 h-80 w-80 rounded-full bg-[#8cd7e5]/20 blur-3xl" />

      <div className="relative mx-auto w-full max-w-[1400px] px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,460px)] xl:gap-16">
          {/* Left Content */}
          <div ref={contentRef} className="max-w-3xl pt-8 lg:pt-14">
            {/* Eyebrow */}
            <div className="mb-8 flex items-center gap-4">
              <div className="h-[2px] w-12 bg-trust-blue" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-trust-blue sm:text-sm">
                Exterior cleaning for homes and businesses
              </span>
            </div>

            {/* Headline */}
            <h1 className="max-w-4xl font-display text-5xl font-black leading-[0.95] tracking-[-0.045em] text-near-black sm:text-6xl lg:text-7xl xl:text-[6.3rem]">
              Clear windows.
              <br />
              Cleaner exteriors.
              <br />
              Reliable local service.
            </h1>

            {/* Subheadline */}
            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-text sm:text-xl">
              White's Exterior Cleaning provides window cleaning, gutter clearing, pressure washing and fascia cleaning across West Sussex with tidy workmanship, clear communication and dependable visits.
            </p>

            {/* CTAs */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <button
                onClick={() => scrollToSection('#contact')}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-trust-blue to-[#1fa8c4] px-8 py-4 text-base font-semibold text-white shadow-[0_18px_40px_rgba(59,110,145,0.22)] transition-all duration-300 hover:-translate-y-0.5"
              >
                Get a free quote
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollToSection('#services')}
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white/90 px-8 py-4 text-base font-semibold text-near-black transition-all duration-300 hover:bg-sky-tone"
              >
                View services
              </button>
            </div>

            {/* Trust badges */}
            <div className="mt-10 flex flex-wrap gap-3">
              {trustPoints.map((point) => (
                <div
                  key={point}
                  className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/88 px-4 py-2.5 text-sm font-medium text-slate-text shadow-[0_10px_24px_rgba(15,23,42,0.06)] backdrop-blur-sm"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#22a55a]" />
                  {point}
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-[1.6rem] border border-white/70 bg-white/72 px-5 py-5 shadow-[0_16px_36px_rgba(15,23,42,0.07)] backdrop-blur-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-trust-blue">Coverage</p>
                <p className="mt-2 text-base font-semibold text-near-black">Worthing and wider West Sussex</p>
              </div>
              <div className="rounded-[1.6rem] border border-white/70 bg-white/72 px-5 py-5 shadow-[0_16px_36px_rgba(15,23,42,0.07)] backdrop-blur-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-trust-blue">Availability</p>
                <p className="mt-2 text-base font-semibold text-near-black">Monday to Saturday visits</p>
              </div>
              <div className="rounded-[1.6rem] border border-white/70 bg-white/72 px-5 py-5 shadow-[0_16px_36px_rgba(15,23,42,0.07)] backdrop-blur-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-trust-blue">Response</p>
                <p className="mt-2 text-base font-semibold text-near-black">Fast replies on phone or WhatsApp</p>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative flex justify-center lg:justify-end lg:pt-12">
            <div
              ref={panelRef}
              className="relative w-full max-w-[460px]"
            >
              <div className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/82 shadow-[0_28px_80px_rgba(15,23,42,0.12)] backdrop-blur-sm">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src="/images/gallery_window.jpg"
                    alt="Clean modern windows on a home in West Sussex"
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-near-black/50 via-near-black/10 to-white/15" />

                  <div className="absolute left-5 right-5 top-5 flex items-center gap-3 rounded-[1.5rem] border border-white/70 bg-white/88 px-4 py-3 shadow-sm backdrop-blur-sm">
                    <BrandLogo imageClassName="h-11 sm:h-12" />
                    <div>
                      <p className="text-sm font-semibold text-near-black">White's Exterior Cleaning</p>
                      <p className="text-xs text-slate-text">Trusted exterior care across West Sussex</p>
                    </div>
                  </div>

                  <div className="absolute bottom-5 left-5 rounded-full border border-white/70 bg-white/92 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-trust-blue shadow-sm">
                    Tidy visits. Honest pricing.
                  </div>
                </div>

                <div className="p-7 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-trust-blue">Popular services</p>
                  <div className="mt-5 space-y-5">
                    {serviceHighlights.map((service, index) => (
                      <div
                        key={service.title}
                        className={index === serviceHighlights.length - 1 ? '' : 'border-b border-slate-200 pb-5'}
                      >
                        <p className="text-[1.45rem] font-semibold leading-tight text-near-black">{service.title}</p>
                        <p className="mt-2 text-base leading-7 text-slate-text">{service.description}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 grid gap-3 sm:grid-cols-2">
                    <a
                      href="tel:07475821221"
                      className="flex items-center gap-3 rounded-[1.4rem] border border-slate-200 bg-sky-tone/55 px-4 py-4 text-left"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-trust-blue shadow-sm">
                        <PhoneCall className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-near-black">Call us</span>
                        <span className="block text-sm text-slate-text">07475 821221</span>
                      </span>
                    </a>
                    <div className="flex items-center gap-3 rounded-[1.4rem] border border-slate-200 bg-white px-4 py-4 text-left">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-trust-blue/10 text-trust-blue">
                        <MessageCircle className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-near-black">Quick replies</span>
                        <span className="block text-sm text-slate-text">WhatsApp us anytime</span>
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-3 rounded-[1.4rem] border border-dashed border-slate-300 bg-white/70 px-4 py-4 text-sm text-slate-text">
                    <Clock3 className="h-4 w-4 text-trust-blue" />
                    Open Monday to Saturday for bookings and quote requests.
                  </div>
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
