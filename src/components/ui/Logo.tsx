import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

const sizes = {
  sm: { container: 'w-7 h-7', text: 'text-sm' },
  md: { container: 'w-8 h-8', text: 'text-base' },
  lg: { container: 'w-10 h-10', text: 'text-lg' },
}

export function Logo({ className, size = 'md' }: LogoProps) {
  const s = sizes[size]

  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      {/* Logo SVG */}
      <div className={cn('relative', s.container)}>
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Background circle */}
          <circle cx="20" cy="20" r="19" stroke="#39FF14" strokeWidth="1.5" strokeOpacity="0.3" />
          {/* Tennis ball arc segments */}
          <path
            d="M12 20 C12 14.5, 20 10, 28 20"
            stroke="#39FF14"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M12 20 C12 25.5, 20 30, 28 20"
            stroke="#39FF14"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Circuit lines */}
          <circle cx="20" cy="20" r="6" stroke="#39FF14" strokeWidth="1.5" strokeOpacity="0.6" />
          <circle cx="20" cy="20" r="2.5" fill="#39FF14" />
          {/* Corner nodes */}
          <circle cx="12" cy="20" r="1.5" fill="#39FF14" fillOpacity="0.8" />
          <circle cx="28" cy="20" r="1.5" fill="#39FF14" fillOpacity="0.8" />
        </svg>
      </div>

      {/* Text */}
      <span className={cn('font-bold text-zinc-100 tracking-tight', s.text)}>
        Value<span className="text-[#39FF14]">Bet</span> AI
      </span>
    </div>
  )
}
