import { useState, useEffect } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import BrandLogo from '../components/BrandLogo'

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
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8"
      >
        <div
          className={`mx-auto max-w-[1400px] rounded-[1.75rem] border transition-all duration-300 ${
            isScrolled
              ? 'border-slate-200/80 bg-white/92 shadow-[0_18px_48px_rgba(15,23,42,0.10)] backdrop-blur-xl'
              : 'border-white/60 bg-white/78 shadow-[0_16px_40px_rgba(15,23,42,0.08)] backdrop-blur-lg'
          }`}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-5 lg:px-6">
            {/* Logo */}
            <a
              href="#"
              className="flex min-w-0 items-center gap-3"
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              aria-label="White's Exterior Cleaning"
            >
              <BrandLogo
                className="shrink-0 rounded-[1.25rem] bg-white p-2 ring-1 ring-slate-200/80 shadow-sm"
                imageClassName="h-10 sm:h-11"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold tracking-[0.16em] text-near-black uppercase">
                  White's Exterior Cleaning
                </p>
                <p className="truncate text-xs text-slate-text">
                  Clean windows, gutters and exteriors across West Sussex
                </p>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden xl:flex items-center gap-8">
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
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:07475821221"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-trust-blue to-[#1fa8c4] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_34px_rgba(59,110,145,0.24)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                <Phone className="w-4 h-4" />
                Call 07475 821221
              </a>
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
          className={`absolute top-0 right-0 h-full w-full max-w-sm border-l border-slate-200 bg-white shadow-xl transition-transform duration-300 ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="p-6 pt-20">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                  setIsMobileMenuOpen(false)
                }}
                className="flex items-start gap-3 text-left"
                aria-label="White's Exterior Cleaning"
              >
                <BrandLogo
                  className="shrink-0 rounded-[1.25rem] bg-sky-tone/60 p-2 ring-1 ring-slate-200/80"
                  imageClassName="h-12"
                />
                <div>
                  <p className="text-sm font-semibold tracking-[0.14em] text-near-black uppercase">
                    White's Exterior Cleaning
                  </p>
                  <p className="mt-1 text-sm text-slate-text">
                    Homes and businesses across West Sussex
                  </p>
                </div>
              </button>
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.href)}
                  className="py-2 text-left text-lg font-medium text-near-black transition-colors hover:text-trust-blue"
                >
                  {link.label}
                </button>
              ))}
              <hr className="my-4 border-border" />
              <a
                href="tel:07475821221"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-trust-blue to-[#1fa8c4] px-6 py-3 text-base font-semibold text-white shadow-card"
              >
                <Phone className="w-5 h-5" />
                Call 07475 821221
              </a>
              <button
                onClick={() => scrollToSection('#contact')}
                className="rounded-full border border-border bg-white px-6 py-3 text-base font-semibold text-near-black transition-colors hover:bg-sky-tone"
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
