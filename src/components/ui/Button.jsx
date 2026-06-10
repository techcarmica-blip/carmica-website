const Button = ({ variant = 'primary', children, href, onClick, className = '', target, rel }) => {
  const baseClass = variant === 'primary' ? 'btn-primary' : 'btn-secondary'
  const cls = `${baseClass} ${className}`

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={cls}>
        {children}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={cls}>
      {children}
    </button>
  )
}

export default Button
