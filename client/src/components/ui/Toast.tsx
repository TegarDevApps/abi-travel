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
    success: <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />,
    error: <AlertCircle className="w-5 h-5 text-danger shrink-0 mt-0.5" />,
    info: <Info className="w-5 h-5 text-info shrink-0 mt-0.5" />,
    warning: <AlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
  }

  const borderColors = {
    success: 'border-l-4 border-l-success border-t-border-strong border-r-border-strong border-b-border-strong',
    error: 'border-l-4 border-l-danger border-t-border-strong border-r-border-strong border-b-border-strong',
    info: 'border-l-4 border-l-info border-t-border-strong border-r-border-strong border-b-border-strong',
    warning: 'border-l-4 border-l-warning border-t-border-strong border-r-border-strong border-b-border-strong'
  }

  return (
    <div className={`
      pointer-events-auto flex items-start justify-between p-4 rounded-sm bg-surface 
      shadow-lg border ${borderColors[item.type]} animate-slide-in-right font-body transition-all duration-200
    `}>
      <div className="flex items-start gap-3 pr-4">
        {icons[item.type]}
        <div className="space-y-0.5">
          <h4 className="text-sm font-semibold text-ink leading-tight">
            {item.title}
          </h4>
          {item.description && (
            <p className="text-xs text-ink-secondary leading-relaxed">
              {item.description}
            </p>
          )}
        </div>
      </div>

      <button
        onClick={onClose}
        className="text-muted hover:text-ink p-1 rounded-sm transition-colors cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}
