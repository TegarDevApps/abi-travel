import React from 'react'
import { Button } from './Button'
import { Sparkles, FolderOpen, SearchX, CalendarX, FileText } from 'lucide-react'

export interface EmptyStateProps {
  icon?: 'folder' | 'search' | 'calendar' | 'document' | 'sparkles' | React.ReactNode
  title: string
  description?: string
  actionLabel?: string
  onAction?: () => void
  secondaryActionLabel?: string
  onSecondaryAction?: () => void
  className?: string
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = 'folder',
  title,
  description,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
  className = ''
}) => {
  const renderIcon = () => {
    if (typeof icon !== 'string') return icon
    
    const iconClass = "w-8 h-8 text-primary/80"
    switch (icon) {
      case 'search':
        return <SearchX className={iconClass} />
      case 'calendar':
        return <CalendarX className={iconClass} />
      case 'document':
        return <FileText className={iconClass} />
      case 'sparkles':
        return <Sparkles className="w-8 h-8 text-accent-gold" />
      case 'folder':
      default:
        return <FolderOpen className={iconClass} />
    }
  }

  return (
    <div className={`
      w-full bg-surface-elevated/40 border border-dashed border-border-strong rounded-md 
      py-16 px-6 text-center flex flex-col items-center justify-center font-body animate-fade-in
      ${className}
    `}>
      {/* Decorative Icon Container */}
      <div className="relative mb-5 flex items-center justify-center">
        <div className="w-16 h-16 rounded-full bg-primary-light/40 border border-primary/20 flex items-center justify-center shadow-xs">
          {renderIcon()}
        </div>
        <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-accent-gold-light border border-accent-gold/40 flex items-center justify-center">
          <span className="w-2 h-2 rounded-full bg-accent-gold" />
        </div>
      </div>

      <h3 className="text-lg md:text-xl font-heading font-semibold text-ink max-w-sm">
        {title}
      </h3>

      {description && (
        <p className="mt-2 text-sm text-ink-secondary max-w-md leading-relaxed">
          {description}
        </p>
      )}

      {(actionLabel || secondaryActionLabel) && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {secondaryActionLabel && onSecondaryAction && (
            <Button variant="secondary" size="sm" onClick={onSecondaryAction}>
              {secondaryActionLabel}
            </Button>
          )}
          {actionLabel && onAction && (
            <Button variant="primary" size="sm" onClick={onAction}>
              {actionLabel}
            </Button>
          )}
        </div>
      )}
    </div>
  )
}
