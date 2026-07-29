import React from 'react'

export interface SkeletonProps {
  variant?: 'line' | 'circle' | 'card' | 'table-row' | 'bento'
  width?: string | number
  height?: string | number
  className?: string
  count?: number
}

export const Skeleton: React.FC<SkeletonProps> = ({
  variant = 'line',
  width,
  height,
  className = '',
  count = 1
}) => {
  // Animasi halus skeleton-pulse dengan dark luxury navy gradient
  const baseStyles = 'bg-gradient-to-r from-[#1A162C] via-[#272140] to-[#1A162C] skeleton-pulse rounded-xl'

  const renderSingle = (index: number) => {
    const style: React.CSSProperties = {}
    if (width !== undefined) style.width = typeof width === 'number' ? `${width}px` : width
    if (height !== undefined) style.height = typeof height === 'number' ? `${height}px` : height

    if (variant === 'circle') {
      return (
        <div
          key={index}
          className={`${baseStyles} rounded-full shrink-0 ${!width ? 'w-10' : ''} ${!height ? 'h-10' : ''} ${className}`}
          style={style}
        />
      )
    }

    if (variant === 'card') {
      return (
        <div 
          key={index}
          className={`bg-[#141221] border border-white/10 rounded-2xl p-6 flex flex-col gap-4 shadow-xl ${className}`}
        >
          <div className={`${baseStyles} w-full h-44 rounded-xl`} />
          <div className="space-y-2 mt-2">
            <div className={`${baseStyles} h-5 w-3/4`} />
            <div className={`${baseStyles} h-3.5 w-1/2`} />
          </div>
          <div className="pt-4 border-t border-white/10 flex items-center justify-between mt-auto">
            <div className={`${baseStyles} h-6 w-1/3`} />
            <div className={`${baseStyles} h-9 w-24 rounded-xl`} />
          </div>
        </div>
      )
    }

    if (variant === 'table-row') {
      return (
        <div key={index} className={`flex items-center justify-between p-4 border-b border-white/5 gap-4 ${className}`}>
          <div className="flex items-center gap-3 flex-1">
            <div className={`${baseStyles} w-8 h-8 rounded-full`} />
            <div className="space-y-1.5 flex-1 max-w-[240px]">
              <div className={`${baseStyles} h-4 w-4/5`} />
              <div className={`${baseStyles} h-3 w-1/2`} />
            </div>
          </div>
          <div className={`${baseStyles} h-6 w-20 rounded-xl hidden sm:block`} />
          <div className={`${baseStyles} h-6 w-24 rounded-xl`} />
          <div className={`${baseStyles} h-4 w-12 rounded-xl hidden md:block`} />
        </div>
      )
    }

    if (variant === 'bento') {
      return (
        <div key={index} className={`bg-[#141221] border border-white/10 rounded-3xl p-6 flex flex-col justify-between shadow-xl ${!height ? 'h-48' : ''} ${className}`} style={style}>
          <div className="flex items-center justify-between">
            <div className={`${baseStyles} h-4 w-28`} />
            <div className={`${baseStyles} w-10 h-10 rounded-xl`} />
          </div>
          <div className="space-y-2">
            <div className={`${baseStyles} h-8 w-1/2`} />
            <div className={`${baseStyles} h-3.5 w-3/4`} />
          </div>
        </div>
      )
    }

    // Default: line
    return (
      <div
        key={index}
        className={`${baseStyles} ${!height ? 'h-4' : ''} ${!width ? 'w-full' : ''} ${className}`}
        style={style}
      />
    )
  }

  if (count > 1) {
    return (
      <div className="flex flex-col gap-3.5 w-full">
        {Array.from({ length: count }).map((_, i) => renderSingle(i))}
      </div>
    )
  }

  return renderSingle(0)
}
