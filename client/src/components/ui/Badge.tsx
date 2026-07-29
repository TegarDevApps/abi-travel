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
    success: 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 shadow-[0_0_10px_rgba(16,185,129,0.15)]',
    warning: 'bg-amber-500/15 text-amber-300 border border-amber-500/30 shadow-[0_0_10px_rgba(245,158,11,0.15)]',
    danger: 'bg-red-500/15 text-red-300 border border-red-500/30 shadow-[0_0_10px_rgba(239,68,68,0.15)]',
    info: 'bg-blue-500/15 text-blue-300 border border-blue-500/30 shadow-[0_0_10px_rgba(59,130,246,0.15)]',
    neutral: 'bg-white/10 text-zinc-300 border border-white/15',
    gold: 'bg-[#D4A24E]/15 text-[#D4A24E] border border-[#D4A24E]/40 shadow-[0_0_15px_rgba(212,162,78,0.25)] font-bold',
    primary: 'bg-[#5B4FE8]/20 text-[#A89FF5] border border-[#5B4FE8]/40 shadow-[0_0_15px_rgba(91,79,232,0.25)] font-bold'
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
