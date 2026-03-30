'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { MATCHES, STAT_CARDS } from '@/lib/data'
import { TrendingUp, TrendingDown, Award, BarChart2 } from 'lucide-react'

function MiniChart() {
  const wins = MATCHES.filter((m) => m.status === 'win').length
  const total = MATCHES.length
  const winRate = Math.round((wins / total) * 100)

  return (
    <div className="flex flex-col gap-3">
      {/* SVG sparkline */}
      <div className="h-16 flex items-end gap-1">
        {MATCHES.map((match, i) => {
          const height = 20 + Math.random() * 80
          const isWin = match.status === 'win'
          return (
            <motion.div
              key={match.id}
              initial={{ height: 0 }}
              whileInView={{ height }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className={cn(
                'flex-1 rounded-sm transition-colors duration-300',
                isWin ? 'bg-[#39FF14]/60' : 'bg-red-500/30',
              )}
            />
          )
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-sm bg-[#39FF14]/60" />
            <span className="text-zinc-500">Gagnés ({wins})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-sm bg-red-500/30" />
            <span className="text-zinc-500">Perdus ({total - wins})</span>
          </div>
        </div>
        <span className="text-[#39FF14] font-semibold">{winRate}% WR</span>
      </div>
    </div>
  )
}

export function TrackRecord() {
  const totalProfit = MATCHES.reduce((acc, m) => {
    const val = parseFloat(m.profit.replace(/[^0-9.-]/g, ''))
    return acc + (m.profit.startsWith('+') ? val : val)
  }, 0)

  return (
    <section
      id="track-record"
      className="py-24 sm:py-32 px-6 bg-[#0a0a0a] border-t border-white/[0.05]"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12"
        >
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-[rgba(57,255,20,0.08)] text-[#39FF14] text-xs font-medium uppercase tracking-widest mb-4 border border-[rgba(57,255,20,0.15)]">
              Bilan
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-zinc-50 tracking-tight">
              Performance vérifiée
            </h2>
            <p className="text-base text-zinc-500 mt-3 max-w-md leading-relaxed">
              10 derniers paris sur le circuit ATP. Mis à jour en temps réel.
            </p>
          </div>

          {/* Verified badge */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-[rgba(57,255,20,0.2)] bg-[rgba(57,255,20,0.04)] self-start sm:self-auto">
            <Award size={12} className="text-[#39FF14]" strokeWidth={1.5} />
            <span className="text-xs text-[#39FF14] font-medium">
              ATP Circuit — Performance vérifiée
            </span>
          </div>
        </motion.div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {STAT_CARDS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="rounded-xl border border-white/[0.07] bg-[#111] p-5 hover:border-white/[0.12] transition-colors"
            >
              <p className="text-xs text-zinc-500 mb-3">{stat.label}</p>
              <div className="flex items-end gap-1">
                <span className="text-2xl font-bold text-zinc-100 tracking-tight">
                  {stat.value}
                </span>
                {stat.suffix && (
                  <span className="text-lg font-semibold text-[#39FF14] mb-0.5">
                    {stat.suffix}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Table */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="lg:col-span-3 rounded-xl border border-white/[0.07] bg-[#111] overflow-hidden"
          >
            {/* Table header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06]">
              <p className="text-sm font-medium text-zinc-200">
                10 derniers paris
              </p>
              <span className="text-xs font-mono text-zinc-600">
                ROI: +{totalProfit.toFixed(2)}u
              </span>
            </div>

            {/* Scrollable table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/[0.05]">
                    {['Date', 'Match', 'AI %', 'Cote', 'Edge', 'Résultat'].map(
                      (h) => (
                        <th
                          key={h}
                          className="px-4 py-3 text-left text-[11px] font-medium text-zinc-600 uppercase tracking-wider"
                        >
                          {h}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {MATCHES.map((match, i) => (
                    <motion.tr
                      key={match.id}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                      className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="px-4 py-3.5 text-xs text-zinc-600 font-mono whitespace-nowrap">
                        {match.date}
                      </td>
                      <td className="px-4 py-3.5 text-sm text-zinc-200 font-medium whitespace-nowrap">
                        {match.match}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-zinc-400 font-mono whitespace-nowrap">
                        {match.aiProb.toFixed(1)}%
                      </td>
                      <td className="px-4 py-3.5 text-xs text-zinc-400 font-mono whitespace-nowrap">
                        {match.bookieOdds.toFixed(2)}
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span
                          className={cn(
                            'text-xs font-semibold px-2 py-0.5 rounded-md',
                            match.edge > 0
                              ? 'text-[#39FF14] bg-[rgba(57,255,20,0.08)]'
                              : 'text-red-400 bg-red-500/08',
                          )}
                        >
                          {match.edge > 0 ? '+' : ''}
                          {match.edge.toFixed(1)}%
                        </span>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span
                            className={cn(
                              'inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-md',
                              match.status === 'win'
                                ? 'text-[#39FF14] bg-[rgba(57,255,20,0.08)]'
                                : 'text-red-400 bg-red-500/08',
                            )}
                          >
                            {match.status === 'win' ? (
                              <TrendingUp size={10} />
                            ) : (
                              <TrendingDown size={10} />
                            )}
                            {match.profit}
                          </span>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Right column */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Chart card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="rounded-xl border border-white/[0.07] bg-[#111] p-5"
            >
              <div className="flex items-center gap-2 mb-4">
                <BarChart2 size={14} className="text-zinc-500" strokeWidth={1.5} />
                <p className="text-sm font-medium text-zinc-200">Distribution Win/Loss</p>
              </div>
              <MiniChart />
            </motion.div>

            {/* Total profit card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="rounded-xl border border-[rgba(57,255,20,0.2)] bg-[rgba(57,255,20,0.03)] p-5 text-center"
            >
              <p className="text-xs text-zinc-500 mb-2 uppercase tracking-widest">
                Profit total sur 10 paris
              </p>
              <p className="text-3xl font-bold text-[#39FF14] text-glow tracking-tight">
                +{totalProfit.toFixed(2)}u
              </p>
              <p className="text-xs text-zinc-600 mt-2">
                Mise unitaire 1u par pari
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
