import { useEffect, useRef, useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'

const faqs = [
  {
    question: 'How are quotes provided?',
    answer: 'Quotes are tailored to the size of the property, access requirements, and the type of cleaning required. You can use the contact form, call us directly, or send a WhatsApp message with details about your property and the work needed. We aim to respond to all enquiries within 24 hours.',
  },
  {
    question: 'Do I need to be at home?',
    answer: 'For most exterior work, you do not need to be on site, provided access is arranged in advance. We can clean windows, gutters, and exterior surfaces while you\'re away. Interior access would only be needed for internal cleaning or if we need access to rear gardens that aren\'t accessible from the outside.',
  },
  {
    question: 'What kind of properties do you work on?',
    answer: 'White\'s Exterior Cleaning covers domestic homes, rental properties, shopfronts, offices, and other commercial premises depending on access and scope. From small terraced houses to large commercial buildings, we have the equipment and expertise to handle jobs of all sizes.',
  },
  {
    question: 'How do I book?',
    answer: 'You can book by calling directly, sending a WhatsApp message, emailing us, or using the contact form on this website. We\'ll discuss your requirements, provide a quote, and schedule a convenient time for the work to be carried out.',
  },
  {
    question: 'How often should I have my windows cleaned?',
    answer: 'For residential properties, we recommend every 4-8 weeks depending on your location and preferences. Properties near the sea or busy roads may need more frequent cleaning. For commercial properties, we can set up regular weekly, fortnightly, or monthly schedules.',
  },
  {
    question: 'What is pure water window cleaning?',
    answer: 'Pure water window cleaning uses deionized water that has had all minerals and impurities removed. This water naturally attracts dirt and dries without leaving streaks or spots, eliminating the need for detergents. It\'s eco-friendly and provides excellent results.',
  },
  {
    question: 'Are you insured?',
    answer: 'Yes, we are fully insured with comprehensive public liability insurance up to £5 million. This covers all our work and gives you complete peace of mind when we\'re working on your property.',
  },
  {
    question: 'What happens if it rains?',
    answer: 'Light rain doesn\'t affect window cleaning with pure water systems. However, for pressure washing and other exterior work, heavy rain may require rescheduling. We\'ll always contact you in advance if we need to reschedule due to weather conditions.',
  },
]

const FAQItem = ({ question, answer, isOpen, onClick }: { question: string; answer: string; isOpen: boolean; onClick: () => void }) => {
  return (
    <div className="border-b border-border last:border-b-0">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className="font-display font-bold text-base sm:text-lg text-near-black pr-4 group-hover:text-trust-blue transition-colors">
          {question}
        </span>
        <div className={`w-8 h-8 rounded-full bg-sky-tone flex items-center justify-center flex-shrink-0 transition-all duration-300 ${isOpen ? 'bg-trust-blue rotate-180' : ''}`}>
          <ChevronDown className={`w-5 h-5 transition-colors ${isOpen ? 'text-white' : 'text-near-black'}`} />
        </div>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 pb-5' : 'max-h-0'}`}
      >
        <p className="text-slate-text leading-relaxed">
          {answer}
        </p>
      </div>
    </div>
  )
}

const FAQ = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [openIndex, setOpenIndex] = useState<number | null>(0)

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
      id="faq"
      ref={sectionRef}
      className="relative w-full py-20 lg:py-32 bg-off-white"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="text-sm font-semibold tracking-[0.12em] uppercase text-trust-blue mb-4 block">
              FAQ
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-near-black leading-[0.95] tracking-[-0.02em] uppercase mb-6">
              Questions?<br />We've Got Answers.
            </h2>
            <p className="text-lg text-slate-text leading-relaxed">
              Here are some of the questions we get asked most often. If you need something more specific, call or message us.
            </p>
          </div>

          {/* FAQ List */}
          <div className={`bg-white rounded-2xl p-6 lg:p-8 shadow-card transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>

          {/* Still have questions */}
          <div className={`text-center mt-12 transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="inline-flex items-center gap-3 bg-white rounded-2xl px-6 py-4 shadow-card">
              <div className="w-10 h-10 rounded-full bg-trust-blue/10 flex items-center justify-center">
                <HelpCircle className="w-5 h-5 text-trust-blue" />
              </div>
              <div className="text-left">
                <p className="font-display font-bold text-near-black">Still have questions?</p>
                <p className="text-sm text-slate-text">
                  Call us on{' '}
                  <a href="tel:07475821221" className="text-trust-blue hover:underline">
                    07475 821221
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ
