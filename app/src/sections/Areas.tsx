import { useEffect, useRef, useState } from 'react'
import { MapPin, Navigation } from 'lucide-react'

const areas = [
  'Chichester',
  'Bognor Regis',
  'Barnham',
  'Littlehampton',
  'Rustington',
  'Angmering',
  'Arundel',
  'Worthing',
  'Shoreham-by-Sea',
  'Lancing',
  'Steyning',
  'Storrington',
  'Pulborough',
  'Billingshurst',
  'Horsham',
  'Burgess Hill',
  'Haywards Heath',
  'Crawley',
]

const Areas = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="areas"
      ref={sectionRef}
      className="relative w-full py-20 lg:py-32 bg-sky-tone"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Content */}
          <div className={`w-full lg:w-1/2 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <span className="text-sm font-semibold tracking-[0.12em] uppercase text-trust-blue mb-4 block">
              Areas We Cover
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-near-black leading-[0.95] tracking-[-0.02em] uppercase mb-6">
              Serving West Sussex<br />County-Wide
            </h2>
            <p className="text-lg text-slate-text leading-relaxed mb-8">
              We provide exterior cleaning services across West Sussex, covering coastal towns, inland villages and larger market towns. From Chichester to Crawley and from Worthing to Horsham, we've got your property covered.
            </p>

            {/* Coverage Info */}
            <div className="flex flex-col sm:flex-row gap-6 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-trust-blue/10 flex items-center justify-center">
                  <Navigation className="w-6 h-6 text-trust-blue" />
                </div>
                <div>
                  <p className="font-display font-bold text-near-black">County-wide</p>
                  <p className="text-sm text-slate-text">Across West Sussex</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-trust-blue/10 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-trust-blue" />
                </div>
                <div>
                  <p className="font-display font-bold text-near-black">Towns & villages</p>
                  <p className="text-sm text-slate-text">Regular service area</p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="bg-white rounded-2xl p-6 shadow-card">
              <p className="text-slate-text mb-4">
                Not sure if we cover your town or village? Give us a call and we'll let you know.
              </p>
              <a
                href="tel:07475821221"
                className="inline-flex items-center gap-2 bg-trust-blue text-white px-6 py-3 rounded-full font-semibold hover:bg-primary-dark transition-colors"
              >
                07475 821221
              </a>
            </div>
          </div>

          {/* Right Content - Areas Grid */}
          <div className={`w-full lg:w-1/2 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-card">
              <h3 className="font-display font-bold text-xl text-near-black mb-6 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-trust-blue" />
                Areas We Serve
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {areas.map((area, index) => (
                  <div
                    key={area}
                    className={`flex items-center gap-2 p-3 bg-off-white rounded-lg transition-all duration-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                    style={{ transitionDelay: `${(index + 3) * 50}ms` }}
                  >
                    <div className="w-2 h-2 rounded-full bg-trust-blue flex-shrink-0" />
                    <span className="text-sm text-near-black">{area}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-text mt-4 text-center">
                Plus villages and surrounding West Sussex areas
              </p>
            </div>

            {/* Map placeholder illustration */}
            <div className="mt-6 relative h-48 rounded-2xl overflow-hidden bg-trust-blue/5 flex items-center justify-center">
              <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full" viewBox="0 0 400 200">
                  <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#3B6E91" strokeWidth="0.5"/>
                  </pattern>
                  <rect width="400" height="200" fill="url(#grid)" />
                </svg>
              </div>
              <div className="relative z-10 text-center">
                <div className="w-16 h-16 rounded-full bg-trust-blue/10 flex items-center justify-center mx-auto mb-3">
                  <MapPin className="w-8 h-8 text-trust-blue" />
                </div>
                <p className="font-display font-bold text-near-black">West Sussex</p>
                <p className="text-sm text-slate-text">Coast, towns and inland villages</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Areas
