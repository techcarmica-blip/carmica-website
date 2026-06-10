const SectionWrapper = ({ children, className = '', id, tight = false }) => {
  return (
    <section
      id={id}
      className={`${tight ? 'py-section-xs sm:py-16 lg:py-20' : 'section-padding'} ${className}`}
    >
      <div className="section-wrapper">
        {children}
      </div>
    </section>
  )
}

export default SectionWrapper
