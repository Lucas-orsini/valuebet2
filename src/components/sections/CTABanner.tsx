'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { ArrowRight, Sparkles } from 'lucide-react'

export function CTABanner() {
  return (
    <section className="py-24 sm:py-32 px-6 bg-[#0a0a0a] border-t border-white/[0.05] relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(57, 255, 20, 0.07), transparent 70%)',
        }}
      />

      {/* Decorative elements */}
      <div
        className="absolute top-10 left-1/4 w-32 h-32 rounded-full opacity-5 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(57,255,20,0.8) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-10 right-1/4 w-48 h-48 rounded-full opacity-[0.03] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(57,255,20,1) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-2xl mx-auto text-center flex flex-col items-center gap-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2"
        >
          <Sparkles size={20} className="text-[#39FF14]" strokeWidth={1.5} />
          <span className="text-xs text-zinc-500 uppercase tracking-widest">
            Prêt à prendre l&apos;avantage ?
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-4"
        >
          <h2 className="text-4xl sm:text-5xl font-semibold text-zinc-50 tracking-[-0.025em] leading-[1.08]">
            Rejoignez les parieurs{' '}
            <span className="text-[#39FF14] text-glow">intelligents</span>
          </h2>
          <p className="text-base text-zinc-400 max-w-md mx-auto leading-relaxed">
            7 jours gratuits. Aucune carte requise. Accédez aux value bets
            dès maintenant et prenez l&apos;avantage sur les bookmakers.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Button
            variant="primary"
            size="lg"
            rightIcon={<ArrowRight size={16} strokeWidth={1.5} />}
            className="px-8"
          >
            Démarrer mon essai gratuit
          </Button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="text-xs text-zinc-600"
        >
          Essai gratuit 7 jours &middot; Annulation sans frais &middot; 18+
        </motion.p>
      </div>
    </section>
  )
}
