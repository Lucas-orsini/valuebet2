'use client'

import { cn } from '@/lib/utils'

interface DigitalGridBackgroundProps {
  className?: string
  intensity?: 'low' | 'medium' | 'high'
}

export function DigitalGridBackground({
  className,
  intensity = 'medium',
}: DigitalGridBackgroundProps) {
  const gridOpacity = {
    low: 'opacity-[0.015]',
    medium: 'opacity-[0.03]',
    high: 'opacity-[0.05]',
  }[intensity]

  return (
    <div className={cn('absolute inset-0 overflow-hidden pointer-events-none', className)}>
      {/* Primary digital grid */}
      <div
        className={cn('absolute inset-0', gridOpacity)}
        style={{
          backgroundImage: `
            linear-gradient(rgba(57, 255, 20, 1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(57, 255, 20, 1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Secondary fine grid */}
      <div
        className="absolute inset-0 opacity-[0.01]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(57, 255, 20, 1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(57, 255, 20, 1) 1px, transparent 1px)
          `,
          backgroundSize: '8px 8px',
        }}
      />

      {/* Tennis court perspective lines */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(57, 255, 20, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(57, 255, 20, 0.5) 1px, transparent 1px),
            radial-gradient(ellipse 60% 40% at 50% 50%, transparent 40%, rgba(57, 255, 20, 0.1) 100%)
          `,
          backgroundSize: '120px 120px, 120px 120px, 100% 100%',
        }}
      />

      {/* Radial glow overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(57, 255, 20, 0.06), transparent 60%)',
        }}
      />

      {/* Center ambient glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 40% 30% at 50% 50%, rgba(57, 255, 20, 0.03), transparent 70%)',
        }}
      />

      {/* Corner vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 80% at 0% 0%, rgba(0,0,0,0.4) 0%, transparent 50%), radial-gradient(ellipse 80% 80% at 100% 0%, rgba(0,0,0,0.4) 0%, transparent 50%)',
        }}
      />
    </div>
  )
}
