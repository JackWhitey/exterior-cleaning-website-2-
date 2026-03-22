import { useEffect, useRef, useState } from 'react'
import { Droplets, Home, Building2, CloudRain, Zap, Sun, Fence, Sparkles } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'

interface Service {
  id: string
  title: string
  shortDesc: string
  fullDesc: string
  method: string
  benefits: string[]
  icon: React.ElementType
  image: string
}

const services: Service[] = [
  {
    id: 'window',
    title: 'Window Cleaning',
    shortDesc: 'Pure water reach-and-wash for streak-free glass. Frames and sills included.',
    fullDesc: 'Our professional window cleaning service uses pure water reach-and-wash technology to deliver crystal-clear, streak-free results every time. We clean not just the glass, but also frames and sills, ensuring a complete finish.',
    method: 'We use water-fed pole systems with purified water that eliminates the need for detergents. The pure water attracts dirt and dries naturally without leaving streaks or spots. For higher windows, we use extendable poles up to 60ft, avoiding the need for ladders in most cases.',
    benefits: ['Streak-free finish', 'Frames and sills cleaned', 'Regular rounds available', 'Reach up to 60ft', 'Eco-friendly pure water system'],
    icon: Droplets,
    image: '/images/residential_garden.jpg',
  },
  {
    id: 'gutter',
    title: 'Gutter Clearing',
    shortDesc: 'Remove leaves, moss and debris to prevent overflows and water damage.',
    fullDesc: 'Full gutter clearance with debris removal and flow checks. We ensure your gutters are free-flowing and protect your property from water damage.',
    method: 'We use specialized gutter vacuum systems with high-reach poles to remove all debris including leaves, moss, and blockages. We also flush the gutters with water to ensure proper flow and check downpipes for any obstructions.',
    benefits: ['Prevents water damage', 'Debris completely removed', 'Downpipe checks included', 'Before/after photos', 'Protects roof and walls'],
    icon: CloudRain,
    image: '/images/gutter_roof.jpg',
  },
  {
    id: 'pressure',
    title: 'Pressure Washing',
    shortDesc: 'Lift dirt, algae and built-up grime from patios, paths and driveways.',
    fullDesc: 'High-pressure cleaning for paving, concrete, decking and cladding—removing algae, grime, stains and restoring surfaces to their original condition.',
    method: 'We use commercial-grade pressure washers with adjustable pressure settings to suit different surfaces. For delicate areas, we use soft washing techniques with appropriate cleaning solutions. We pre-treat stubborn stains and algae for optimal results.',
    benefits: ['Removes algae and moss', 'Restores original colour', 'Slip hazard reduction', 'Increases surface lifespan', 'Suitable for multiple surfaces'],
    icon: Zap,
    image: '/images/pressure_washing.jpg',
  },
  {
    id: 'fascia',
    title: 'Fascia & Soffit Cleaning',
    shortDesc: 'Restore the outside finish of your property with careful UPVC cleaning.',
    fullDesc: 'Freshen the front of your property with careful cleaning of fascias, soffits and exterior trim. We remove dirt, algae and stains to restore that like-new appearance.',
    method: 'We use low-pressure washing with specialized UPVC cleaning solutions that break down dirt and algae without damaging the surfaces. We clean all exterior trim including fascias, soffits, bargeboards, and cladding.',
    benefits: ['Restores like-new appearance', 'UPVC safe methods', 'Cladding wash-downs', 'Improves curb appeal', 'Protects from deterioration'],
    icon: Home,
    image: '/images/fascias_soffits.jpg',
  },
  {
    id: 'conservatory',
    title: 'Conservatory Cleaning',
    shortDesc: 'Restore glass, roof panels and frames to brighten your space.',
    fullDesc: 'Complete conservatory cleaning service that restores glass, roof panels and frames to brighten the whole space and improve curb appeal.',
    method: 'We clean all conservatory elements including glass roofs, side panels, frames, and gutters. We use pure water systems for glass and appropriate cleaners for frames. Roof panels are carefully accessed and cleaned to remove moss, algae and dirt buildup.',
    benefits: ['Brighter interior', 'Glass roof cleaning', 'Frame restoration', 'Gutter clearing included', 'Extends conservatory life'],
    icon: Sun,
    image: '/images/conservatory.jpg',
  },
  {
    id: 'roof',
    title: 'Roof Moss Removal',
    shortDesc: 'Careful roof cleaning to reduce moss build-up and improve appearance.',
    fullDesc: 'Professional roof moss removal and treatment to protect your roof tiles and improve the overall appearance of your property.',
    method: 'We manually remove moss using specialized scrapers designed for your roof tile type. After removal, we apply a biocide treatment that kills remaining moss spores and prevents regrowth. We work carefully to avoid damage to tiles.',
    benefits: ['Protects roof tiles', 'Prevents water ingress', 'Improves appearance', 'Biocide treatment included', 'Prevents regrowth'],
    icon: Building2,
    image: '/images/gallery_roof.jpg',
  },
  {
    id: 'decking',
    title: 'Decking Cleaning',
    shortDesc: 'Restore wooden decking by removing algae, dirt and grime.',
    fullDesc: 'Professional decking cleaning that removes algae, dirt, and grime to restore your wooden deck to its natural beauty and make it safe to use.',
    method: 'We use controlled pressure washing with deck-specific cleaning solutions that remove algae and dirt without damaging the wood. We can also apply decking oil or stain after cleaning to protect the wood.',
    benefits: ['Removes slippery algae', 'Restores natural colour', 'Extends deck life', 'Optional oiling service', 'Safe for all wood types'],
    icon: Fence,
    image: '/images/decking.jpg',
  },
  {
    id: 'chemical',
    title: 'Chemical Treatments',
    shortDesc: 'Specialized treatments for stubborn stains, algae and moss prevention.',
    fullDesc: 'Professional chemical treatments for stubborn stains, algae, lichen, and moss prevention on various exterior surfaces.',
    method: 'We use professional-grade biocides and cleaning solutions specifically formulated for exterior surfaces. All treatments are applied according to manufacturer guidelines and are safe for plants and pets once dry.',
    benefits: ['Long-lasting protection', 'Prevents regrowth', 'Kills algae and lichen', 'Safe application', 'Suitable for all surfaces'],
    icon: Sparkles,
    image: '/images/gallery_driveway.jpg',
  },
]

const Services = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const [selectedService, setSelectedService] = useState<Service | null>(null)
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set())

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0')
            setVisibleCards((prev) => new Set([...prev, index]))
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    const cards = sectionRef.current?.querySelectorAll('[data-index]')
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative w-full py-20 lg:py-32 bg-off-white"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-sm font-semibold tracking-[0.12em] uppercase text-trust-blue mb-4 block">
            Our Services
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-near-black leading-[0.95] tracking-[-0.02em] uppercase mb-6">
            One Team.<br />Full Exterior Care.
          </h2>
          <p className="text-lg text-slate-text leading-relaxed">
            We clean windows, clear gutters, treat roofs and wash hard surfaces—so your property looks sharp and stays protected. Click on any service to learn more about our methods.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            const isVisible = visibleCards.has(index)

            return (
              <div
                key={service.id}
                data-index={index}
                onClick={() => setSelectedService(service)}
                className={`service-card bg-white rounded-2xl p-6 cursor-pointer border border-border/50 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                } transition-all duration-500`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-trust-blue/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-trust-blue" />
                </div>
                <h3 className="font-display font-bold text-lg text-near-black mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-text leading-relaxed">
                  {service.shortDesc}
                </p>
                <div className="mt-4 flex items-center text-trust-blue text-sm font-medium">
                  Learn more
                  <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Service Detail Dialog */}
      <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedService && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-trust-blue/10 flex items-center justify-center">
                    <selectedService.icon className="w-5 h-5 text-trust-blue" />
                  </div>
                  <DialogTitle className="font-display font-bold text-2xl text-near-black">
                    {selectedService.title}
                  </DialogTitle>
                </div>
                <DialogDescription className="text-base text-slate-text">
                  {selectedService.fullDesc}
                </DialogDescription>
              </DialogHeader>

              <div className="mt-6 space-y-6">
                {/* Image */}
                <div className="rounded-xl overflow-hidden">
                  <img
                    src={selectedService.image}
                    alt={selectedService.title}
                    className="w-full h-48 object-cover"
                  />
                </div>

                {/* Method */}
                <div>
                  <h4 className="font-display font-bold text-lg text-near-black mb-2">
                    How We Do It
                  </h4>
                  <p className="text-slate-text leading-relaxed">
                    {selectedService.method}
                  </p>
                </div>

                {/* Benefits */}
                <div>
                  <h4 className="font-display font-bold text-lg text-near-black mb-3">
                    Key Benefits
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedService.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-slate-text">
                        <div className="w-1.5 h-1.5 rounded-full bg-trust-blue flex-shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div className="pt-4">
                  <a
                    href="#contact"
                    onClick={() => setSelectedService(null)}
                    className="block w-full bg-trust-blue text-white text-center px-6 py-3 rounded-full font-semibold hover:bg-primary-dark transition-colors"
                  >
                    Get a quote for {selectedService.title}
                  </a>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}

export default Services
