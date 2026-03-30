'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { HOW_IT_WORKS_STEPS, type HowItWorksStep } from '@/lib/data'
import { Brain, TrendingUp, Send } from 'lucide-react'

const iconMap = {
  brain: Brain,
  'trending-up': TrendingUp,
  send: Send,
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

function HexagonCard({
  step,
  index,
}: {
  step: HowItWorksStep
  index: number
}) {
  const Icon = iconMap[step.icon as keyof typeof iconMap] ?? Brain

  return (
    <motion.div
      variants={itemVariants}
      className="group relative flex flex-col items-center text-center p-8 rounded-2xl border border-white/[0.07] bg-[#111] hover:border-[rgba(57,255,20,0.2)] hover:bg-[#131313] transition-all duration-300"
    >
      {/* Step number */}
      <div className="absolute top-4 left-4">
        <span className="text-xs font-mono text-zinc-600">STEP {step.number}</span>
      </div>

      {/* Icon */}
      <div className="relative mt-4 mb-6">
        {/* Outer ring */}
        <div
          className="absolute inset-0 rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-300"
          style={{
            background:
              'radial-gradient(circle, rgba(57,255,20,0.15) 0%, transparent 70%)',
          }}
        />
        {/* Hexagon container */}
        <div
          className="relative w-16 h-16 hexagon flex items-center justify-center"
          style={{
            background:
              'linear-gradient(135deg, rgba(57,255,20,0.08) 0%, rgba(57,255,20,0.02) 100%)',
            border: '1px solid rgba(57,255,20,0.15)',
          }}
        >
          <Icon
            size={24}
            strokeWidth={1.5}
            className="text-[#39FF14] animate-float"
            style={{ animationDelay: `${index * 0.5}s` }}
          />
        </div>
      </div>

      {/* Content */}
      <h3 className="text-lg font-semibold text-zinc-100 tracking-tight mb-3">
        {step.title}
      </h3>
      <p className="text-sm text-zinc-500 leading-relaxed max-w-xs">
        {step.description}
      </p>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-16 h-px bg-[#39FF14] opacity-40 group-hover:opacity-80 transition-all duration-300" />
    </motion.div>
  )
}

export function HowItWorks() {
  return (
    <section id="method" className="py-24 sm:py-32 px-6 bg-[#0a0a0a] border-t border-white/[0.05]">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16 sm:mb-20"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-[rgba(57,255,20,0.08)] text-[#39FF14] text-xs font-medium uppercase tracking-widest mb-4 border border-[rgba(57,255,20,0.15)]">
            Méthode
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-zinc-50 tracking-tight mb-4">
            Comment ça marche
          </h2>
          <p className="text-base text-zinc-500 max-w-lg mx-auto leading-relaxed">
            Une méthodologie en 3 étapes. Du data mining à votre portefeuille,
            sans friction.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <HexagonCard key={step.number} step={step} index={index} />
          ))}
        </motion.div>

        {/* Bottom widget teaser */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 rounded-2xl border border-white/[0.07] bg-[#111] p-6 overflow-hidden relative"
        >
          {/* Background glow */}
          <div
            className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-10"
            style={{
              background: 'radial-gradient(circle, rgba(57,255,20,0.4) 0%, transparent 70%)',
            }}
          />

          <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-4">
            {/* Mock Telegram notification */}
            <div className="flex-shrink-0 flex items-start gap-3 w-full sm:w-auto">
              <div className="w-8 h-8 rounded-full bg-[rgba(57,255,20,0.1)] border border-[rgba(57,255,20,0.2)] flex items-center justify-center flex-shrink-0">
                <Send size={14} className="text-[#39FF14]" strokeWidth={1.5} />
              </div>
              <div className="text-left">
                <p className="text-xs font-medium text-zinc-300 mb-0.5">ValueBet Bot</p>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1a1a1a] border border-white/[0.07]">
                  <span className="text-[10px] text-zinc-500">Alerte —</span>
                  <span className="text-xs text-[#39FF14] font-semibold">
                    Sinner vs. Medvedev — Edge +4.8%
                  </span>
                </div>
              </div>
            </div>

            <div className="flex-1 sm:border-l sm:border-white/[0.07] sm:pl-4">
              <p className="text-xs text-zinc-500 leading-relaxed">
                Les alerts Telegram sont envoyées en moyenne{' '}
                <span className="text-zinc-300">2h30 avant le match</span>,
                vous laissant le temps de placer votre pari avant que les cotes ne baissent.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
