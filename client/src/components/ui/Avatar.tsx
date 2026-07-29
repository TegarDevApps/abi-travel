import React from 'react'

export interface AvatarProps {
  src?: string | null
  name?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  status?: 'online' | 'offline' | 'busy' | 'away'
  className?: string
  roleBadge?: string
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  name = 'Jamaah',
  size = 'md',
  status,
  className = '',
  roleBadge
}) => {
  const [hasError, setHasError] = React.useState(false)

  const getInitials = (str: string) => {
    return str
      .split(' ')
      .map((part) => part.charAt(0))
      .filter((_, i) => i < 2)
      .join('')
      .toUpperCase()
  }

  const sizes = {
    xs: 'w-7 h-7 text-xs',
    sm: 'w-9 h-9 text-xs',
    md: 'w-11 h-11 text-sm font-semibold',
    lg: 'w-14 h-14 text-base font-semibold',
    xl: 'w-20 h-20 text-xl font-bold'
  }

  const statusDots = {
    online: 'bg-success ring-2 ring-surface',
    offline: 'bg-muted ring-2 ring-surface',
    busy: 'bg-danger ring-2 ring-surface',
    away: 'bg-warning ring-2 ring-surface'
  }

  const statusSizes = {
    xs: 'w-2 h-2 bottom-0 right-0',
    sm: 'w-2.5 h-2.5 bottom-0 right-0',
    md: 'w-3 h-3 bottom-0 right-0',
    lg: 'w-3.5 h-3.5 bottom-0.5 right-0.5',
    xl: 'w-4 h-4 bottom-1 right-1'
  }

  return (
    <div className={`relative inline-flex shrink-0 ${className}`}>
      <div
        className={`
          ${sizes[size]} rounded-full overflow-hidden flex items-center justify-center font-body
          bg-[#5B4FE8]/25 text-white border border-[#5B4FE8]/50 shadow-[0_0_15px_rgba(91,79,232,0.3)] transition-all select-none
        `}
      >
        {src && !hasError ? (
          <img
            src={src}
            alt={name}
            onError={() => setHasError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <span>{getInitials(name)}</span>
        )}
      </div>

      {status && (
        <span
          className={`absolute rounded-full ${statusDots[status]} ${statusSizes[size]}`}
        />
      )}

      {roleBadge && (
        <span className="absolute -bottom-1 -right-1 bg-accent-gold text-surface text-[9px] px-1.5 py-0.2 font-bold uppercase rounded-sm border border-surface shadow-xs">
          {roleBadge}
        </span>
      )}
    </div>
  )
}
