import { useEffect, useRef, useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'

const contactInfo = [
  {
    icon: Phone,
    label: 'Phone',
    value: '07475 821221',
    href: 'tel:07475821221',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'jack@whitesexteriorcleaning.co.uk',
    href: 'mailto:jack@whitesexteriorcleaning.co.uk',
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Mon - Sat, 8am - 6pm',
    href: null,
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Worthing, West Sussex',
    href: null,
  },
]

const serviceOptions = [
  'Window Cleaning',
  'Gutter Clearing',
  'Pressure Washing',
  'Fascia & Soffit Cleaning',
  'Conservatory Cleaning',
  'Roof Moss Removal',
  'Decking Cleaning',
  'Chemical Treatments',
  'Multiple Services',
  'Other',
]

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    location: '',
    message: '',
  })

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    toast({
      title: 'Message sent!',
      description: 'We\'ll get back to you within 24 hours.',
    })

    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      location: '',
      message: '',
    })
    setIsSubmitting(false)
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full py-20 lg:py-32 bg-sky-tone"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-sm font-semibold tracking-[0.12em] uppercase text-trust-blue mb-4 block">
            Get In Touch
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-near-black leading-[0.95] tracking-[-0.02em] uppercase mb-6">
            Let's Get Your<br />Exterior Looking Sharp.
          </h2>
          <p className="text-lg text-slate-text leading-relaxed">
            Ready to book? Fill out the form below and we'll get back to you with a clear quote and available dates.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className={`w-full lg:w-2/3 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 lg:p-8 shadow-card">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="name">Your Name *</Label>
                  <Input
                    id="name"
                    placeholder="John Smith"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="h-12"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="h-12"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="07700 000000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required
                    className="h-12"
                  />
                </div>

                {/* Service */}
                <div className="space-y-2">
                  <Label htmlFor="service">Service Required *</Label>
                  <Select
                    value={formData.service}
                    onValueChange={(value) => setFormData({ ...formData, service: value })}
                  >
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {serviceOptions.map((service) => (
                        <SelectItem key={service} value={service}>
                          {service}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Location */}
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="location">Property Location *</Label>
                  <Input
                    id="location"
                    placeholder="Your address or area"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    required
                    className="h-12"
                  />
                </div>

                {/* Message */}
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="message">Additional Details</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us more about your property and what you need..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="resize-none"
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-6 h-12 bg-trust-blue hover:bg-primary-dark text-white font-semibold rounded-full"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Sending...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send className="w-4 h-4" />
                    Get a free quote
                  </span>
                )}
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className={`w-full lg:w-1/3 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <div className="space-y-4">
              {contactInfo.map((item, index) => {
                const Icon = item.icon
                const content = (
                  <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-card">
                    <div className="w-12 h-12 rounded-xl bg-trust-blue/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-trust-blue" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-text uppercase tracking-wide">{item.label}</p>
                      <p className="font-medium text-near-black">{item.value}</p>
                    </div>
                  </div>
                )

                return item.href ? (
                  <a
                    key={index}
                    href={item.href}
                    className="block hover:scale-[1.02] transition-transform"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={index}>{content}</div>
                )
              })}

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/447475821221"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-green-500 rounded-xl shadow-card hover:bg-green-600 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-white/80 uppercase tracking-wide">WhatsApp</p>
                  <p className="font-medium text-white">Message us anytime</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
