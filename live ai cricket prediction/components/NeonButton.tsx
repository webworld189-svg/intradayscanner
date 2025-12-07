'use client'

import { ReactNode, ButtonHTMLAttributes } from 'react'

interface NeonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  glow?: boolean
}

export default function NeonButton({
  children,
  variant = 'primary',
  size = 'md',
  glow = true,
  className = '',
  ...props
}: NeonButtonProps) {
  const variants = {
    primary: 'bg-premium-blue text-white shadow-premium hover:shadow-premium-hover',
    secondary: 'bg-premium-violet text-white shadow-premium hover:shadow-premium-hover',
    success: 'bg-premium-blue text-white shadow-premium hover:shadow-premium-hover',
    danger: 'bg-red-600 text-white shadow-premium hover:shadow-premium-hover',
    ghost: 'glass border border-border-default text-premium-blue hover:bg-premium-blue/10',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  return (
    <button
      className={`
        font-heading font-extrabold rounded-lg
        transition-smooth scale-on-hover scale-on-active
        ${variants[variant]}
        ${sizes[size]}
        ${glow ? 'hover-glow-blue' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  )
}

