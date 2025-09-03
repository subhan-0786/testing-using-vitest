import { useState } from 'react'

const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  disabled = false,
  size = 'medium',
  className = '',
  type = 'button',
  ...rest
}) => {
  const [clickCount, setClickCount] = useState(0)
  
  const handleClick = (e) => {
    if (!disabled) {
      setClickCount(prev => prev + 1)
      onClick?.(e)
    }
  }

  const baseClasses = 'px-4 py-2 rounded font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2'
  
  const variantClasses = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
    secondary: 'bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-500',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
    success: 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500'
  }
  
  const sizeClasses = {
    small: 'px-3 py-1 text-sm',
    medium: 'px-4 py-2',
    large: 'px-6 py-3 text-lg'
  }
  
  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${disabledClasses} ${className}`

  // Extract optional custom test id
  const { ['data-testid']: customTestId, ...forward } = rest

  return (
    <button
      type={type}
      className={classes}
      onClick={handleClick}
      disabled={disabled}
      data-testid={customTestId ?? 'button'}
      data-click-count={clickCount}
      {...forward}
    >
      {children}
    </button>
  )
}

export default Button
