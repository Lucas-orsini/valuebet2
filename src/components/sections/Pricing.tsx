'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { PRICING_PLANS } from '@/lib/data'
import { Check, Minus, Zap } from 'lucide-react'

export function Pricing() {
  return (
    <section
      id="pricing"
      className="py-24 sm:py-32 px-6 bg-[#0a0a0a] border-t border-white/[0.05]"
    >
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-[rgba(57,255,20,0.08)] text-[#39FF14] text-xs font-medium uppercase tracking-widest mb-4 border border-[rgba(57,255,20,0.15)]">
            Tarifs
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-zinc-50 tracking-tight mb-4">
            Des prix transparents
          </h2>
          <p className="text-base text-zinc-500 max-w-md mx-auto leading-relaxed">
            Pas de frais cachés. Pas d&apos;engagement. Annulez quand vous voulez.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {PRICING_PLANS.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className={cn(
                'relative rounded-2xl p-6 flex flex-col gap-5',
                plan.isBestValue
                  ? 'border border-[rgba(57,255,20,0.35)] bg-[#111] glow-border-active'
                  : 'border border-white/[0.07] bg-[#0d0d0d]',
              )}
            >
              {/* Best value badge */}
              {plan.isBestValue && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#39FF14] text-black text-[11px] font-bold">
                      Best Value
                    </span>
                    {plan.badge && (
                      <span className="px-3 py-1 rounded-full bg-[rgba(57,255,20,0.15)] text-[#39FF14] text-[11px] font-semibold border border-[rgba(57,255,20,0.25)]">
                        {plan.badge}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Plan title */}
              <div>
                <p className="text-sm font-medium text-zinc-400">{plan.title}</p>
                <div className="flex items-end gap-1.5 mt-2">
                  <span className="text-5xl font-bold text-zinc-50 tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-zinc-500 text-sm mb-2">{plan.billing}</span>
                </div>
                <p className="text-xs text-zinc-600 mt-1">
                  Résiliation libre · Sans engagement
                </p>
              </div>

              {/* CTA */}
              <Button
                variant={plan.isBestValue ? 'primary' : 'secondary'}
                size="md"
                className="w-full justify-center"
                rightIcon={<Zap size={13} strokeWidth={1.5} />}
              >
                Commencer
              </Button>

              {/* Features */}
              <ul className="flex flex-col gap-2.5">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2.5 text-sm text-zinc-300"
                  >
                    <Check
                      size={13}
                      strokeWidth={2}
                      className="text-[#39FF14] shrink-0"
                    />
                    {feature}
                  </li>
                ))}
                {plan.missing?.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2.5 text-sm text-zinc-600"
                  >
                    <Minus
                      size={13}
                      strokeWidth={2}
                      className="text-zinc-700 shrink-0"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Money back guarantee */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="text-center text-xs text-zinc-600 mt-8"
        >
          Satisfait ou remboursé sous 7 jours &middot; Paiement sécurisé{' '}
          <span className="text-zinc-500">Visa / Mastercard / Stripe</span>
        </motion.p>
      </div>
    </section>
  )
}
