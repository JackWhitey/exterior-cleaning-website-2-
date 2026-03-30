import companyLogo from '../../logo/Whites exterior cleaning - white-Photoroom.png'

type BrandLogoProps = {
  className?: string
  imageClassName?: string
  framed?: boolean
}

const joinClasses = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(' ')

const BrandLogo = ({
  className,
  imageClassName = 'h-12 w-auto',
  framed = false,
}: BrandLogoProps) => {
  const image = (
    <img
      src={companyLogo}
      alt="White's Exterior Cleaning logo"
      className={joinClasses('block w-auto object-contain', imageClassName)}
    />
  )

  if (framed) {
    return (
      <div
        className={joinClasses(
          'inline-flex items-center justify-center rounded-[1.5rem] border border-white/70 bg-white/95 p-3 shadow-card backdrop-blur-sm',
          className,
        )}
      >
        {image}
      </div>
    )
  }

  return <div className={className}>{image}</div>
}

export default BrandLogo
