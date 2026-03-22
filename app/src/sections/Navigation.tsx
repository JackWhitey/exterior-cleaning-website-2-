import { useState, useEffect } from 'react'
import { Menu, X, Phone } from 'lucide-react'

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Before & After', href: '#before-after' },
    { label: 'Commercial', href: '#commercial' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ]

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-md shadow-sm py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#"
              className="font-display font-bold text-xl sm:text-2xl text-near-black tracking-tight"
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            >
              White's
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.href)}
                  className="nav-link text-sm font-medium text-slate-text hover:text-trust-blue transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:07475821221"
                className="flex items-center gap-2 text-sm font-medium text-slate-text hover:text-trust-blue transition-colors"
              >
                <Phone className="w-4 h-4" />
                07475 821221
              </a>
              <button
                onClick={() => scrollToSection('#contact')}
                className="bg-trust-blue text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-primary-dark transition-colors shadow-card"
              >
                Get a quote
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-near-black"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="absolute inset-0 bg-near-black/50" onClick={() => setIsMobileMenuOpen(false)} />
        <div
          className={`absolute top-0 right-0 w-full max-w-sm h-full bg-white shadow-xl transition-transform duration-300 ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="p-6 pt-20">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.href)}
                  className="text-left text-lg font-medium text-near-black hover:text-trust-blue transition-colors py-2"
                >
                  {link.label}
                </button>
              ))}
              <hr className="my-4 border-border" />
              <a
                href="tel:07475821221"
                className="flex items-center gap-3 text-lg font-medium text-trust-blue"
              >
                <Phone className="w-5 h-5" />
                07475 821221
              </a>
              <button
                onClick={() => scrollToSection('#contact')}
                className="bg-trust-blue text-white px-6 py-3 rounded-full text-base font-semibold hover:bg-primary-dark transition-colors mt-4"
              >
                Get a free quote
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navigation
