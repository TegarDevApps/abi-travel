import React, { createContext, useContext, useState, useCallback } from 'react'
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react'

export type ToastType = 'success' | 'error' | 'info' | 'warning'

export interface ToastMessage {
  id: string
  type: ToastType
  title: string
  description?: string
  duration?: number
}

interface ToastContextType {
  toast: (props: Omit<ToastMessage, 'id'>) => void
  success: (title: string, description?: string) => void
  error: (title: string, description?: string) => void
  info: (title: string, description?: string) => void
  warning: (title: string, description?: string) => void
  remove: (id: string) => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export const useToast = () => {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([])

  const remove = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const addToast = useCallback(({ type, title, description, duration = 4000 }: Omit<ToastMessage, 'id'>) => {
    const id = Math.random().toString(36).substring(2, 9)
    const newToast: ToastMessage = { id, type, title, description, duration }
    
    setToasts((prev) => [...prev, newToast])

    if (duration > 0) {
      setTimeout(() => {
        remove(id)
      }, duration)
    }
  }, [remove])

  const success = useCallback((title: string, description?: string) => addToast({ type: 'success', title, description }), [addToast])
  const error = useCallback((title: string, description?: string) => addToast({ type: 'error', title, description }), [addToast])
  const info = useCallback((title: string, description?: string) => addToast({ type: 'info', title, description }), [addToast])
  const warning = useCallback((title: string, description?: string) => addToast({ type: 'warning', title, description }), [addToast])

  return (
    <ToastContext.Provider value={{ toast: addToast, success, error, info, warning, remove }}>
      {children}
      
      {/* Toast Container - z-toast (400) */}
      <div className="fixed bottom-5 right-5 z-toast flex flex-col-reverse gap-3 max-w-md w-full pointer-events-none px-4 sm:px-0">
        {toasts.map((item) => (
          <ToastItem key={item.id} item={item} onClose={() => remove(item.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  )
}

const ToastItem: React.FC<{ item: ToastMessage; onClose: () => void }> = ({ item, onClose }) => {
  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5 drop-shadow-[0_0_8px_rgba(52,211,153,0.4)]" />,
    error: <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5 drop-shadow-[0_0_8px_rgba(248,113,113,0.4)]" />,
    info: <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5 drop-shadow-[0_0_8px_rgba(96,165,250,0.4)]" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5 drop-shadow-[0_0_8px_rgba(251,191,36,0.4)]" />
  }

  const styles = {
    success: 'border-l-4 border-l-emerald-500 border-emerald-500/30 bg-[#1A1628]/95 bg-gradient-to-r from-emerald-500/10 via-[#1A1628]/95 to-[#1A1628]/95',
    error: 'border-l-4 border-l-red-500 border-red-500/30 bg-[#1A1628]/95 bg-gradient-to-r from-red-500/10 via-[#1A1628]/95 to-[#1A1628]/95',
    info: 'border-l-4 border-l-blue-500 border-blue-500/30 bg-[#1A1628]/95 bg-gradient-to-r from-blue-500/10 via-[#1A1628]/95 to-[#1A1628]/95',
    warning: 'border-l-4 border-l-amber-500 border-amber-500/30 bg-[#1A1628]/95 bg-gradient-to-r from-amber-500/10 via-[#1A1628]/95 to-[#1A1628]/95'
  }

  return (
    <div className={`
      pointer-events-auto flex items-start justify-between p-4 rounded-xl text-white
      shadow-[0_10px_30px_rgba(0,0,0,0.6)] border backdrop-blur-xl ${styles[item.type]} 
      animate-slide-in-right font-body transition-all duration-200 min-w-[320px]
    `}>
      <div className="flex items-start gap-3 pr-4">
        {icons[item.type]}
        <div className="space-y-1">
          <h4 className="text-sm font-semibold text-white tracking-wide leading-tight">
            {item.title}
          </h4>
          {item.description && (
            <p className="text-xs text-zinc-300 leading-relaxed font-normal">
              {item.description}
            </p>
          )}
        </div>
      </div>

      <button
        onClick={onClose}
        className="text-zinc-400 hover:text-white hover:bg-white/10 p-1.5 rounded-lg transition-colors cursor-pointer shrink-0"
        title="Tutup notifikasi"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}
