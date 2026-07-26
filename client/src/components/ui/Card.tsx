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
    // Border tipis dengan kontras jelas dan shadow elegan
    default: 'bg-white border border-[#E0DFE8] shadow-[0_2px_12px_rgba(20,18,31,0.03)]',
    elevated: 'bg-[#FCFCFE] border border-[#DADAEC] shadow-[0_8px_28px_rgba(20,18,31,0.06)] hover:shadow-[0_12px_36px_rgba(20,18,31,0.09)]',
    // Interactive: micro-interaction scale 1.02, glowing border pada hover
    interactive: 'bg-white border border-[#DCDAEC] shadow-[0_6px_24px_rgba(20,18,31,0.06)] hover:shadow-[0_16px_40px_rgba(91,79,232,0.12)] hover:border-[#5B4FE8]/50 hover:-translate-y-1 cursor-pointer active:scale-[0.99]',
    sunken: 'bg-[#F4F3F8] border border-[#E2E1EA] shadow-inner',
    gold: 'bg-gradient-to-br from-[#FFFBF4] via-[#FFF9ED] to-[#FBF3E3] border border-[#D4A24E]/40 shadow-[0_8px_30px_rgba(212,162,78,0.12)] hover:shadow-[0_14px_40px_rgba(212,162,78,0.2)] hover:border-[#D4A24E]',
    glass: 'bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.08)]'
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
