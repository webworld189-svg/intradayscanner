'use client'

import { ButtonHTMLAttributes, ReactNode } from 'react'

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  glow?: boolean
}

export default function IconButton({
  icon,
  variant = 'primary',
  size = 'md',
  glow = true,
  className = '',
  ...props
}: IconButtonProps) {
  const variants = {
    primary: 'bg-gradient-primary text-white shadow-neon-blue hover:shadow-glow-blue',
    secondary: 'glass border border-neon-purple/30 text-neon-purple hover:bg-neon-purple/10',
    ghost: 'glass border border-neon-blue/20 text-neon-blue hover:border-neon-blue/50',
  }

  const sizes = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-12 h-12 text-lg',
    lg: 'w-16 h-16 text-2xl',
  }

  return (
    <button
      className={`
        rounded-lg flex items-center justify-center
        transition-all duration-300
        ${variants[variant]}
        ${sizes[size]}
        ${glow ? 'hover:scale-110' : ''}
        active:scale-95
        ${className}
      `}
      {...props}
    >
      {icon}
    </button>
  )
}

