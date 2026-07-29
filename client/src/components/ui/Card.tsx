import React from 'react'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'interactive' | 'sunken' | 'gold' | 'glass'
  padding?: 'none' | 'sm' | 'md' | 'lg'
  children: React.ReactNode
  className?: string
}

export const Card: React.FC<CardProps> = ({
  variant = 'default',
  padding = 'md',
  children,
  className = '',
  ...props
}) => {
  const baseStyles = 'rounded-2xl transition-all duration-250 ease-out overflow-hidden font-body relative'
  
  const variants = {
    default: 'bg-[#141221] border border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.4)] text-[#F0EFF5]',
    elevated: 'bg-[#1C182D] border border-white/15 shadow-[0_10px_35px_rgba(0,0,0,0.6)] text-white hover:shadow-[0_15px_40px_rgba(91,79,232,0.15)]',
    interactive: 'bg-[#161324] border border-white/15 shadow-[0_8px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_16px_40px_rgba(91,79,232,0.25)] hover:border-[#5B4FE8]/60 hover:-translate-y-1 cursor-pointer active:scale-[0.99] text-white',
    sunken: 'bg-[#0B0914] border border-white/10 shadow-inner text-zinc-300',
    gold: 'bg-gradient-to-br from-[#1B162C] via-[#141022] to-[#0E0B1A] border border-[#D4A24E]/40 shadow-[0_10px_35px_rgba(0,0,0,0.7)] text-white hover:border-[#D4A24E] hover:shadow-[0_15px_45px_rgba(212,162,78,0.25)]',
    glass: 'bg-[#141221]/80 backdrop-blur-xl border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.5)] text-white'
  }

  const paddings = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-6 sm:p-7',
    lg: 'p-8 sm:p-10'
  }

  return (
    <div
      className={`${baseStyles} ${variants[variant]} ${paddings[padding]} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
