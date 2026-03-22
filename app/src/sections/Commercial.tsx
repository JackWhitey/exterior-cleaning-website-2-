import { useEffect, useRef, useState } from 'react'
import { Building2, CheckCircle2, Users, Calendar, Shield, FileCheck } from 'lucide-react'

const commercialFeatures = [
  {
    icon: Calendar,
    title: 'Reliable Scheduling',
    description: 'Regular maintenance contracts with consistent visit dates that work around your business hours.',
  },
  {
    icon: Shield,
    title: 'Fully Insured',
    description: 'Comprehensive public liability insurance up to £5 million for complete peace of mind.',
  },
  {
    icon: FileCheck,
    title: 'Risk Assessments',
    description: 'Full method statements and risk assessments provided for all commercial work.',
  },
  {
    icon: Users,
    title: 'Dedicated Teams',
    description: 'Experienced crews equipped for large-scale projects with minimal disruption.',
  },
]

const commercialServices = [
  'Office building window cleaning',
  'Retail shopfront maintenance',
  'Industrial unit cleaning',
  'Property portfolio management',
  'Landlord regular services',
  'School and college cleaning',
  'Hotel and hospitality',
  'Healthcare facilities',
]

const Commercial = () => {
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

  const scrollToContact = () => {
    const element = document.querySelector('#contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="commercial"
      ref={sectionRef}
      className="relative w-full py-20 lg:py-32 bg-off-white overflow-hidden"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Content */}
          <div className={`w-full lg:w-1/2 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <span className="text-sm font-semibold tracking-[0.12em] uppercase text-trust-blue mb-4 block">
              Commercial Services
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-near-black leading-[0.95] tracking-[-0.02em] uppercase mb-6">
              Shopfronts.<br />Offices.<br />Site Teams.
            </h2>
            <p className="text-lg text-slate-text leading-relaxed mb-8">
              Reliable scheduling, clear risk assessments, and tidy finishes—so your business keeps looking professional. We handle everything from small shops to large commercial portfolios.
            </p>

            {/* CTA */}
            <button
              onClick={scrollToContact}
              className="bg-trust-blue text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-primary-dark transition-all duration-300 shadow-card hover:shadow-card-hover mb-10"
            >
              Request a commercial quote
            </button>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {commercialFeatures.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <div
                    key={index}
                    className={`flex items-start gap-3 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                    style={{ transitionDelay: `${(index + 2) * 100}ms` }}
                  >
                    <div className="w-10 h-10 rounded-lg bg-trust-blue/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-trust-blue" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-sm text-near-black mb-1">
                        {feature.title}
                      </h4>
                      <p className="text-xs text-slate-text leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right Content - Image & Services */}
          <div className={`w-full lg:w-1/2 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            {/* Circular Image */}
            <div className="relative flex justify-center mb-10">
              <div
                className="relative w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] lg:w-[400px] lg:h-[400px] rounded-full overflow-hidden"
                style={{
                  border: '6px solid rgba(255,255,255,0.75)',
                  boxShadow: '0 18px 45px rgba(15,23,42,0.10)',
                }}
              >
                <img
                  src="/images/commercial_shopfront.jpg"
                  alt="Commercial cleaning"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Stats badge */}
              <div className="absolute -bottom-4 right-1/4 bg-white rounded-2xl px-6 py-4 shadow-card">
                <div className="text-center">
                  <p className="font-display font-black text-3xl text-trust-blue">50+</p>
                  <p className="text-xs text-slate-text">Commercial clients</p>
                </div>
              </div>
            </div>

            {/* Commercial Services List */}
            <div className="bg-white rounded-2xl p-6 shadow-card">
              <div className="flex items-center gap-2 mb-4">
                <Building2 className="w-5 h-5 text-trust-blue" />
                <h4 className="font-display font-bold text-lg text-near-black">
                  Commercial Services We Offer
                </h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {commercialServices.map((service, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-sm text-slate-text"
                  >
                    <CheckCircle2 className="w-4 h-4 text-trust-blue flex-shrink-0" />
                    {service}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Commercial
