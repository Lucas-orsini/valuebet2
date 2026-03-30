'use client'

import { cn } from '@/lib/utils'
import { Logo } from '@/components/ui/Logo'
import { FOOTER_COLUMNS, PAYMENT_METHODS } from '@/lib/data'
import { ShieldAlert } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#0a0a0a] pt-12 pb-8 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Top section */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <Logo size="sm" className="mb-4" />
            <p className="text-xs text-zinc-500 leading-relaxed max-w-[220px]">
              Outil d&apos;aide à la décision pour les paris sportifs tennis.
              Analyses basées sur XGBoost. À utiliser de manière responsable.
            </p>

            {/* Payment methods */}
            <div className="mt-6">
              <p className="text-[10px] text-zinc-600 uppercase tracking-widest mb-3">
                Paiement sécurisé
              </p>
              <div className="flex items-center gap-3 flex-wrap">
                {PAYMENT_METHODS.map((method) => (
                  <div
                    key={method}
                    className="px-2.5 py-1 rounded border border-white/[0.07] bg-white/[0.02]"
                  >
                    <span className="text-[10px] text-zinc-500 font-medium">
                      {method}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <p className="text-[11px] font-medium text-zinc-400 mb-4 uppercase tracking-widest">
                {column.title}
              </p>
              <ul className="flex flex-col gap-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className={cn(
                        'text-xs transition-colors duration-150',
                        'text-zinc-500 hover:text-zinc-300',
                        link.label === '18+ Jouer responsable' &&
                          'text-red-400/70 hover:text-red-400 font-medium',
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Legal warning — French required */}
        <div className="mb-8 p-4 rounded-xl border border-red-500/15 bg-red-500/[0.04]">
          <div className="flex items-start gap-3">
            <ShieldAlert
              size={16}
              className="text-red-400 mt-0.5 shrink-0"
              strokeWidth={1.5}
            />
            <div className="space-y-2">
              <p className="text-xs font-semibold text-red-400">
                Avertissement légal — France
              </p>
              <p className="text-[11px] text-zinc-500 leading-relaxed">
                Les paris sportifs sont réglementés en France par l&apos;ANJ (Autorité Nationale des Jeux).
                ValueBet AI est un outil d&apos;aide à la décision statistique. Il ne constitue pas une incitation
                au jeu. Le jeu doit rester un divertissement, pas une source de revenus garantie.
                Les performances passées ne préjugent pas des résultats futurs. Miser uniquement
                des sommes que vous pouvez vous permettre de perdre. Des problèmes avec le jeu ?
                Appelez le 09 74 75 13 13 (appel non surtaxé).
              </p>
              <p className="text-[11px] font-semibold text-red-400/80">
                Réservé aux personnes majeures (18+) · Accessible uniquement depuis la France métropolitaine
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/[0.05]">
          <p className="text-[11px] text-zinc-600">
            &copy; 2025 ValueBet AI. Tous droits réservés.
          </p>
          <div className="flex items-center gap-4">
            {['Confidentialité', 'CGU', 'Cookies'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[11px] text-zinc-600 hover:text-zinc-400 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
