const GlossNumber = ({ value, unit = 'GU', size = 'base', className = '' }) => {
  const sizeClasses = {
    sm: 'text-lg',
    base: 'text-2xl',
    lg: 'text-4xl',
    xl: 'text-6xl',
    hero: 'text-8xl',
  }

  return (
    <span className={`gloss-number ${sizeClasses[size]} font-semibold ${className}`}>
      {value}
      {unit && <span className="text-[0.5em] ml-1 opacity-70">{unit}</span>}
    </span>
  )
}

export default GlossNumber
