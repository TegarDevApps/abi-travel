import React, { forwardRef } from 'react'
import { AlertCircle, CheckCircle2 } from 'lucide-react'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  success?: boolean
  fullWidth?: boolean
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  success,
  fullWidth = true,
  className = '',
  id,
  disabled,
  ...props
}, ref) => {
  const inputId = id || (label ? `input-${label.toLowerCase().replace(/\s+/g, '-')}` : undefined)

  return (
    <div className={`flex flex-col gap-2 ${fullWidth ? 'w-full' : ''}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs font-bold uppercase tracking-wider text-zinc-300 font-body flex items-center justify-between"
        >
          <span>{label}</span>
          {props.required && <span className="text-[#D64545] normal-case font-medium text-xs">*Wajib</span>}
        </label>
      )}
      
      <div className="relative flex items-center w-full">
        {leftIcon && (
          <div className="absolute left-4 z-10 text-zinc-400 pointer-events-none flex items-center justify-center w-5 h-5">
            {leftIcon}
          </div>
        )}

        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          className={`
            w-full h-12 bg-[#1C182B] text-white text-sm rounded-xl font-body transition-all duration-200
            border border-white/20 placeholder:text-zinc-500
            hover:border-[#5B4FE8]/60 hover:bg-[#1E1930]
            focus:bg-[#1E1930] focus:border-[#5B4FE8] focus:ring-4 focus:ring-[#5B4FE8]/20 focus:outline-none
            disabled:opacity-50 disabled:bg-zinc-800 disabled:cursor-not-allowed disabled:border-zinc-700
            ${leftIcon ? 'pl-12' : 'pl-4'}
            ${(rightIcon || error || success) ? 'pr-12' : 'pr-4'}
            ${error ? '!border-[#D64545] focus:!border-[#D64545] focus:!ring-[#D64545]/20 !text-[#FF8888] !bg-red-950/20' : ''}
            ${success ? '!border-emerald-500 focus:!border-emerald-500 focus:!ring-emerald-500/20 !bg-emerald-950/20' : ''}
            ${className}
          `}
          {...props}
        />

        <div className="absolute right-4 z-10 flex items-center justify-center space-x-1">
          {error && <AlertCircle className="w-5 h-5 text-[#D64545] pointer-events-none" />}
          {success && !error && <CheckCircle2 className="w-5 h-5 text-emerald-400 pointer-events-none" />}
          {rightIcon && !error && !success && <span className="text-zinc-400 flex items-center justify-center">{rightIcon}</span>}
        </div>
      </div>

      {(error || helperText) && (
        <p className={`text-xs font-body flex items-center gap-1.5 mt-0.5 ${error ? 'text-[#D64545] font-medium' : 'text-zinc-400'}`}>
          {error || helperText}
        </p>
      )}
    </div>
  )
})

Input.displayName = 'Input'
