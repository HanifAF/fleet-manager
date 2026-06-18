import React from 'react'

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost' }> = ({
  children,
  variant = 'primary',
  className = '',
  ...rest
}) => {
  const base = 'inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium'
  const variants: Record<string, string> = {
    primary: 'bg-sky-700 text-white hover:bg-sky-600',
    ghost: 'bg-white border text-slate-700 hover:bg-slate-50',
  }
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  )
}

export default Button
