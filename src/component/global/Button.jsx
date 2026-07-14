import React from 'react'

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseClasses = 'inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2'

  const variants = {
    primary: 'bg-[#0096c7] text-white hover:bg-[#0077a6] focus:ring-[#0096c7]',
    secondary: 'bg-white/90 text-[#003b5c] hover:bg-white focus:ring-white'
  }

  return (
    <button className={`${baseClasses} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}

export default Button
