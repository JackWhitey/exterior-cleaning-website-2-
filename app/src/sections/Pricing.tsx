import { useEffect, useRef, useState } from 'react'
import { Check, Phone, Home, Building, Warehouse } from 'lucide-react'

const pricingPlans = [
  {
    id: 'small',
    name: 'Small Home',
    price: 'From £18',
    description: 'Perfect for terraced houses and small semi-detached homes',
    icon: Home,
    features: [
      'All exterior windows',
      'Frames and sills',
      'Front door',
      'Pure water finish',
    ],
    popular: false,
  },
  {
    id: 'medium',
    name: 'Medium Home',
    price: 'From £28',
    description: 'Ideal for larger semi-detached and detached houses',
    icon: Building,
    features: [
      'All exterior windows',
      'Frames and sills',
      'Front & back doors',
      'Conservatory glass',
      'Pure water finish',
    ],
    popular: true,
  },
  {
    id: 'large',
    name: 'Large / Commercial',
    price: 'Custom Quote',
    description: 'For large properties, commercial buildings, and regular contracts',
    icon: Warehouse,
    features: [
      'All exterior windows',
      'Frames and sills',
      'All doors',
      'Conservatory & roof',
      'Regular scheduling',
      'Priority booking',
    ],
    popular: false,
  },
]

const additionalServices = [
  { name: 'Gutter Clearing', price: 'From £45' },
  { name: 'Pressure Washing (Patio)', price: 'From £60' },
  { name: 'Pressure Washing (Driveway)', price: 'From £80' },
  { name: 'Fascia & Soffit Cleaning', price: 'From £55' },
  { name: 'Conservatory Roof', price: 'From £75' },
  { name: 'Roof Moss Treatment', price: 'From £150' },
]

const Pricing = () => {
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
      id="pricing"
      ref={sectionRef}
      className="relative w-full py-20 lg:py-32 bg-sky-tone"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-sm font-semibold tracking-[0.12em] uppercase text-trust-blue mb-4 block">
            Transparent Pricing
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-near-black leading-[0.95] tracking-[-0.02em] uppercase mb-6">
            Simple Pricing.<br />No Surprises.
          </h2>
          <p className="text-lg text-slate-text leading-relaxed">
            Final price depends on access, height, and surface condition. We confirm before we start.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {pricingPlans.map((plan, index) => {
            const Icon = plan.icon
            return (
              <div
                key={plan.id}
                className={`relative bg-white rounded-2xl p-6 lg:p-8 transition-all duration-500 ${
                  plan.popular ? 'shadow-card-hover ring-2 ring-trust-blue' : 'shadow-card'
                } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${(index + 1) * 100}ms` }}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-trust-blue text-white text-xs font-bold px-4 py-1 rounded-full">
                    MOST POPULAR
                  </div>
                )}

                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${plan.popular ? 'bg-trust-blue/10' : 'bg-sky-tone'}`}>
                    <Icon className={`w-6 h-6 ${plan.popular ? 'text-trust-blue' : 'text-slate-text'}`} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-near-black">
                      {plan.name}
                    </h3>
                  </div>
                </div>

                <div className="mb-4">
                  <span className="font-display font-black text-3xl text-near-black">
                    {plan.price}
                  </span>
                </div>

                <p className="text-sm text-slate-text mb-6">
                  {plan.description}
                </p>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-slate-text">
                      <Check className="w-4 h-4 text-trust-blue flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={scrollToContact}
                  className={`w-full py-3 rounded-full font-semibold transition-all duration-300 ${
                    plan.popular
                      ? 'bg-trust-blue text-white hover:bg-primary-dark'
                      : 'bg-sky-tone text-near-black hover:bg-trust-blue hover:text-white'
                  }`}
                >
                  Get a quote
                </button>
              </div>
            )
          })}
        </div>

        {/* Additional Services */}
        <div className={`bg-white rounded-2xl p-6 lg:p-8 shadow-card transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h3 className="font-display font-bold text-xl text-near-black mb-6">
            Additional Services
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {additionalServices.map((service, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-off-white rounded-xl"
              >
                <span className="text-sm font-medium text-near-black">{service.name}</span>
                <span className="text-sm font-bold text-trust-blue">{service.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className={`text-center mt-12 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-slate-text mb-4">
            Not sure what you need? Give us a call for a free, no-obligation quote.
          </p>
          <a
            href="tel:07475821221"
            className="inline-flex items-center gap-2 bg-white text-near-black px-6 py-3 rounded-full font-semibold hover:bg-trust-blue hover:text-white transition-all duration-300 shadow-card"
          >
            <Phone className="w-4 h-4" />
            07475 821221
          </a>
        </div>
      </div>
    </section>
  )
}

export default Pricing
