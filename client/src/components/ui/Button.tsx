import React from 'react'
import { Loader2 } from 'lucide-react'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'gold'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
  icon?: React.ReactNode
  children: React.ReactNode
  fullWidth?: boolean
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  icon,
  children,
  className = '',
  disabled,
  fullWidth = false,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-body font-medium transition-all duration-200 ease-out select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none active:scale-[0.98]'
  
  const variants = {
    primary: 'bg-[#5B4FE8] text-white hover:bg-[#483DC7] shadow-[0_4px_14px_rgba(91,79,232,0.35)] hover:shadow-[0_6px_20px_rgba(91,79,232,0.5)] border border-[#5B4FE8]/20',
    secondary: 'bg-[#1A162C] text-white hover:bg-[#251F3C] border border-white/20 hover:border-[#D4A24E]/50 shadow-[0_4px_12px_rgba(0,0,0,0.4)] hover:shadow-[0_6px_20px_rgba(212,162,78,0.2)] transition-all',
    ghost: 'bg-transparent text-zinc-400 hover:bg-[#5B4FE8]/15 hover:text-white',
    danger: 'bg-[#D64545] text-white hover:bg-[#BA3434] shadow-[0_4px_12px_rgba(214,69,69,0.3)] hover:shadow-md border border-red-600/20',
    gold: 'bg-gradient-to-r from-[#D4A24E] to-[#C08A33] text-black hover:from-[#DFAD56] hover:to-[#C7913A] shadow-[0_4px_14px_rgba(212,162,78,0.35)] hover:shadow-[0_6px_20px_rgba(212,162,78,0.5)] font-bold border border-[#D4A24E]/30'
  }

  const sizes = {
    sm: 'h-9 px-3.5 text-xs rounded-lg gap-1.5 font-semibold',
    md: 'h-11 px-5 text-sm rounded-xl gap-2 font-semibold',
    lg: 'h-13 px-7 py-3.5 text-base rounded-2xl gap-2.5 font-bold'
  }

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
      ) : icon ? (
        <span className="shrink-0 flex items-center">{icon}</span>
      ) : null}
      <span className="truncate">{children}</span>
    </button>
  )
}
