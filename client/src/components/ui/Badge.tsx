import React from 'react'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'gold' | 'primary'
  size?: 'sm' | 'md'
  dot?: boolean
  children: React.ReactNode
  className?: string
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'neutral',
  size = 'md',
  dot = false,
  children,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-body font-semibold tracking-wide rounded-lg whitespace-nowrap select-none transition-all shadow-2xs'
  
  const variants = {
    success: 'bg-[#E6F7F0] text-[#14704B] border border-[#1E9E6B]/30',
    warning: 'bg-[#FEF6E6] text-[#B87A0C] border border-[#E5A220]/30',
    danger: 'bg-[#FCEEEA] text-[#B53232] border border-[#D64545]/30',
    info: 'bg-[#EBF2FE] text-[#1E5DBC] border border-[#3B82F6]/30',
    neutral: 'bg-[#F3F2F7] text-[#4E4B61] border border-[#D6D5E0]',
    gold: 'bg-gradient-to-r from-[#FBF4E4] to-[#F9EBD3] text-[#A67520] border border-[#D4A24E]/40 font-bold',
    primary: 'bg-[#EBF0FF] text-[#4134B5] border border-[#5B4FE8]/30 font-bold'
  }

  const sizes = {
    sm: 'text-[11px] px-2.5 py-0.5 gap-1.5',
    md: 'text-xs px-3 py-1 gap-1.5'
  }

  const dotColors = {
    success: 'bg-[#1E9E6B] shadow-[0_0_6px_#1E9E6B]',
    warning: 'bg-[#E5A220]',
    danger: 'bg-[#D64545]',
    info: 'bg-[#3B82F6]',
    neutral: 'bg-[#6B6880]',
    gold: 'bg-[#D4A24E] shadow-[0_0_6px_#D4A24E]',
    primary: 'bg-[#5B4FE8] shadow-[0_0_6px_#5B4FE8]'
  }

  return (
    <span className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {dot && (
        <span className={`w-2 h-2 rounded-full shrink-0 animate-pulse ${dotColors[variant]}`} />
      )}
      <span>{children}</span>
    </span>
  )
}
