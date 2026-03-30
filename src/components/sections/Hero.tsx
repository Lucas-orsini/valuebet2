'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { AnimatedTextGenerate } from '@/components/ui/AnimatedTextGenerate'
import { DigitalGridBackground } from '@/components/ui/DigitalGridBackground'
import { Button } from '@/components/ui/Button'
import { HERO_BADGES } from '@/lib/data'
import { ArrowRight, Zap } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 bg-[#0a0a0a] overflow-hidden pt-14">
      {/* Background layers */}
      <DigitalGridBackground className="z-0" intensity="medium" />

      {/* Radial accent glow */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% -5%, rgba(57, 255, 20, 0.08), transparent 65%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto gap-8">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[rgba(57,255,20,0.2)] bg-[rgba(57,255,20,0.05)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#39FF14] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#39FF14]" />
            </span>
            <span className="text-xs text-[#39FF14] font-medium tracking-wide">
              {HERO_BADGES[0]}
            </span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="w-full"
        >
          <AnimatedTextGenerate
            text="Trouvez les Value Bets que les bookmakers manquent"
            speed={0.35}
            mode="dark"
            className="text-center"
          />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.2 }}
          className="text-base sm:text-lg text-zinc-400 max-w-xl leading-relaxed"
        >
          L&apos;IA analyse 2 400+ matchs par jour. Identifie les cotes surévaluées.
          Generate un ROI moyen de <span className="text-[#39FF14] font-semibold">+14.2%</span>.
          Join les parieurs qui prennent l&apos;avantage.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.4 }}
          className="flex flex-col sm:flex-row items-center gap-3 mt-2"
        >
          <Button
            variant="primary"
            size="lg"
            rightIcon={<ArrowRight size={16} strokeWidth={1.5} />}
            className="min-w-[200px]"
          >
            Essai gratuit 7j
          </Button>
          <Button
            variant="secondary"
            size="lg"
            leftIcon={<Zap size={15} strokeWidth={1.5} />}
            className="min-w-[200px]"
          >
            Voir un exemple
          </Button>
        </motion.div>

        {/* Social proof */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.6 }}
          className="text-xs text-zinc-600 flex items-center gap-2"
        >
          <span className="flex -space-x-1.5">
            {['JC', 'ML', 'TK', 'AP', 'SR'].map((initials) => (
              <span
                key={initials}
                className="w-5 h-5 rounded-full bg-zinc-800 border border-[#0a0a0a] flex items-center justify-center text-[9px] text-zinc-300 font-medium"
              >
                {initials}
              </span>
            ))}
          </span>
          <span>
            +380 parieurs actifs &middot; Pas de carte requise
          </span>
        </motion.p>

        {/* Stat pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.8 }}
          className="flex flex-wrap items-center justify-center gap-3 mt-4"
        >
          {[
            { label: 'ROI', value: '+14.2%' },
            { label: 'Yield', value: '+5.1%' },
            { label: 'Win Rate', value: '62%' },
            { label: 'Paris/jour', value: '15+' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/[0.07] bg-white/[0.02] backdrop-blur-sm"
            >
              <span className="text-[#39FF14] text-sm font-bold">{stat.value}</span>
              <span className="text-zinc-500 text-xs">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none z-10"
        style={{
          background: 'linear-gradient(to top, #0a0a0a, transparent)',
        }}
      />
    </section>
  )
}
