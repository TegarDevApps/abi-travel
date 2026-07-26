import React, { useEffect } from 'react'
import { X, AlertTriangle, Info, CheckCircle2, AlertCircle } from 'lucide-react'
import { Button } from './Button'

export interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  subtitle?: string
  children?: React.ReactNode
  variant?: 'default' | 'confirmation'
  confirmType?: 'danger' | 'warning' | 'info' | 'success'
  confirmTitle?: string
  confirmMessage?: string
  onConfirm?: () => void
  confirmText?: string
  cancelText?: string
  isLoading?: boolean
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  variant = 'default',
  confirmType = 'warning',
  confirmTitle,
  confirmMessage,
  onConfirm,
  confirmText = 'Konfirmasi',
  cancelText = 'Batal',
  isLoading = false,
  maxWidth = 'md'
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isLoading) {
        onClose()
      }
    }
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose, isLoading])

  if (!isOpen) return null

  const widths = {
    sm: 'max-w-sm',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-6xl'
  }

  const icons = {
    danger: <AlertCircle className="w-7 h-7 text-[#D64545]" />,
    warning: <AlertTriangle className="w-7 h-7 text-[#E5A220]" />,
    info: <Info className="w-7 h-7 text-[#3B82F6]" />,
    success: <CheckCircle2 className="w-7 h-7 text-emerald-400" />
  }

  const iconBg = {
    danger: 'bg-red-500/10 border border-red-500/20 text-[#D64545]',
    warning: 'bg-amber-500/10 border border-amber-500/20 text-[#E5A220]',
    info: 'bg-blue-500/10 border border-blue-500/20 text-[#3B82F6]',
    success: 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
  }

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Dark Luxury Overlay with intense blur */}
      <div 
        className="fixed inset-0 bg-[#0A0810]/85 backdrop-blur-md transition-opacity duration-200" 
        onClick={!isLoading ? onClose : undefined} 
      />

      {/* Modal Dialog Container — Solid Obsidian Gold, 24px Radius */}
      <div className={`
        relative w-full ${widths[maxWidth]} bg-[#161324] text-[#F0EFF5] rounded-3xl border border-white/20 
        shadow-[0_25px_90px_rgba(0,0,0,0.95)] z-10 overflow-hidden font-body transition-all duration-300 my-auto
      `}>
        {/* Close Button */}
        <button
          onClick={onClose}
          disabled={isLoading}
          className="absolute top-5 right-5 p-2.5 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 border border-transparent hover:border-white/10 transition-all cursor-pointer disabled:opacity-50 z-20"
          aria-label="Tutup"
        >
          <X className="w-5 h-5" />
        </button>

        {variant === 'confirmation' ? (
          <div className="p-8 text-center sm:text-left flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className={`p-4 rounded-2xl shrink-0 ${iconBg[confirmType]}`}>
              {icons[confirmType]}
            </div>
            <div className="flex-1 space-y-3">
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-white leading-snug">
                {confirmTitle || title || 'Konfirmasi Tindakan'}
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed font-body">
                {confirmMessage || children}
              </p>
              
              <div className="pt-4 flex flex-col-reverse sm:flex-row justify-end gap-3 border-t border-white/10">
                <Button 
                  variant="secondary" 
                  onClick={onClose} 
                  disabled={isLoading}
                  className="!bg-white/10 !text-white hover:!bg-white/15"
                >
                  {cancelText}
                </Button>
                <Button 
                  variant={confirmType === 'danger' ? 'danger' : confirmType === 'warning' ? 'gold' : 'primary'} 
                  onClick={onConfirm} 
                  isLoading={isLoading}
                >
                  {confirmText}
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col max-h-[88vh]">
            {/* Modal Header */}
            {(title || subtitle) && (
              <div className="px-7 py-6 border-b border-white/15 bg-[#1B172C] pr-16">
                {title && (
                  <h2 className="text-xl sm:text-2xl font-heading font-bold text-white leading-tight">
                    {title}
                  </h2>
                )}
                {subtitle && (
                  <p className="text-xs sm:text-sm font-semibold text-[#D4A24E] mt-1 font-mono">
                    {subtitle}
                  </p>
                )}
              </div>
            )}

            {/* Modal Body */}
            <div className="p-7 overflow-y-auto space-y-6 text-zinc-200">
              {children}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
