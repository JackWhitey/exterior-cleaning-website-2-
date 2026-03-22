import { useState, useRef, useEffect } from 'react'
import { MoveHorizontal } from 'lucide-react'

interface BeforeAfterImage {
  id: string
  title: string
  beforeImage: string
  afterImage: string
  description: string
}

const beforeAfterImages: BeforeAfterImage[] = [
  {
    id: 'patio',
    title: 'Patio Restoration',
    beforeImage: '/images/before_after_patio.jpg',
    afterImage: '/images/before_after_patio.jpg',
    description: 'Complete patio transformation - moss and algae removed',
  },
  {
    id: 'driveway',
    title: 'Driveway Cleaning',
    beforeImage: '/images/before_after_driveway.jpg',
    afterImage: '/images/before_after_driveway.jpg',
    description: 'Driveway restored to original condition',
  },
  {
    id: 'windows',
    title: 'Window Cleaning',
    beforeImage: '/images/before_after_windows.jpg',
    afterImage: '/images/before_after_windows.jpg',
    description: 'Crystal clear windows inside and out',
  },
]

const BeforeAfterSlider = ({ image, isReversed = false }: { image: BeforeAfterImage; isReversed?: boolean }) => {
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPosition(percentage)
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    handleMove(e.clientX)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true)
    handleMove(e.touches[0].clientX)
  }

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) handleMove(e.clientX)
    }
    const handleTouchMove = (e: TouchEvent) => {
      if (isDragging) handleMove(e.touches[0].clientX)
    }
    const handleEnd = () => setIsDragging(false)

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseup', handleEnd)
      window.addEventListener('touchmove', handleTouchMove)
      window.addEventListener('touchend', handleEnd)
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleEnd)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchend', handleEnd)
    }
  }, [isDragging])

  // For demo purposes, we'll use the same image but apply CSS filters to simulate before/after
  // In production, you would use two different images
  const beforeStyle = isReversed 
    ? { filter: 'grayscale(30%) brightness(0.9)' }
    : { filter: 'grayscale(50%) brightness(0.7) contrast(0.9)' }

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden cursor-col-resize select-none"
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
    >
      {/* After Image (full) */}
      <div className="absolute inset-0">
        <img
          src={image.afterImage}
          alt={`${image.title} after`}
          className="w-full h-full object-cover"
          draggable={false}
        />
        <div className="absolute top-4 right-4 bg-trust-blue text-white text-xs font-bold px-3 py-1 rounded-full">
          AFTER
        </div>
      </div>

      {/* Before Image (clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img
          src={image.beforeImage}
          alt={`${image.title} before`}
          className="w-full h-full object-cover"
          style={beforeStyle}
          draggable={false}
        />
        <div className="absolute top-4 left-4 bg-near-black text-white text-xs font-bold px-3 py-1 rounded-full">
          BEFORE
        </div>
      </div>

      {/* Slider Line */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-white shadow-lg"
        style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
      >
        {/* Handle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center">
          <MoveHorizontal className="w-5 h-5 text-near-black" />
        </div>
      </div>
    </div>
  )
}

const BeforeAfter = () => {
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
      id="before-after"
      ref={sectionRef}
      className="relative w-full py-20 lg:py-32 bg-sky-tone"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Section Header */}
        <div className={`max-w-3xl mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-sm font-semibold tracking-[0.12em] uppercase text-trust-blue mb-4 block">
            Results That Speak
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-near-black leading-[0.95] tracking-[-0.02em] uppercase mb-6">
            Before & After
          </h2>
          <p className="text-lg text-slate-text leading-relaxed">
            Drag the slider to see the dramatic transformations we achieve. From moss-covered patios to crystal-clear windows, our work speaks for itself.
          </p>
        </div>

        {/* Before/After Sliders */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {beforeAfterImages.map((image, index) => (
            <div
              key={image.id}
              className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${(index + 1) * 150}ms` }}
            >
              <BeforeAfterSlider image={image} isReversed={index === 1} />
              <div className="mt-4">
                <h3 className="font-display font-bold text-lg text-near-black">
                  {image.title}
                </h3>
                <p className="text-sm text-slate-text">
                  {image.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Gallery Thumbnails */}
        <div className={`mt-16 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h3 className="font-display font-bold text-xl text-near-black mb-6">
            More Transformations
          </h3>
          <div className="flex flex-wrap gap-4">
            {[
              { src: '/images/gallery_window.jpg', label: 'Windows' },
              { src: '/images/gallery_gutter.jpg', label: 'Gutters' },
              { src: '/images/gallery_driveway.jpg', label: 'Driveways' },
              { src: '/images/gallery_roof.jpg', label: 'Roofs' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-4 border-white shadow-card hover:scale-105 transition-transform cursor-pointer"
              >
                <img
                  src={item.src}
                  alt={item.label}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-near-black/40 flex items-center justify-center">
                  <span className="text-white text-xs font-semibold">{item.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default BeforeAfter
