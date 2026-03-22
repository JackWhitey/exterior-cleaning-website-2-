import { useEffect, useState } from 'react'
import './App.css'
import Navigation from './sections/Navigation'
import Hero from './sections/Hero'
import Services from './sections/Services'
import BeforeAfter from './sections/BeforeAfter'
import Commercial from './sections/Commercial'
import Pricing from './sections/Pricing'
import Reviews from './sections/Reviews'
import Areas from './sections/Areas'
import FAQ from './sections/FAQ'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import WhatsAppButton from './components/WhatsAppButton'

function App() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    // Trigger load animation
    const timer = setTimeout(() => setIsLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className={`min-h-screen bg-off-white transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      {/* Grain overlay */}
      <div className="grain-overlay" />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main>
        <Hero />
        <Services />
        <BeforeAfter />
        <Commercial />
        <Pricing />
        <Reviews />
        <Areas />
        <FAQ />
        <Contact />
      </main>
      
      {/* Footer */}
      <Footer />
      
      {/* WhatsApp Float Button */}
      <WhatsAppButton />
    </div>
  )
}

export default App
