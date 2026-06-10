const Card = ({ children, className = '', hover = true }) => {
  return (
    <div className={`card p-6 ${hover ? 'hover:border-gold-hover' : ''} ${className}`}>
      {children}
    </div>
  )
}

export default Card
