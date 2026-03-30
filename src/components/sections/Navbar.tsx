'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Logo } from '@/components/ui/Logo'
import { Button } from '@/components/ui/Button'
import { NAV_ITEMS } from '@/lib/data'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-50 h-14 flex items-center',
        'transition-all duration-200',
        scrolled
          ? 'bg-[rgba(10,10,10,0.85)] backdrop-blur-md border-b border-white/[0.07]'
          : 'bg-transparent',
      )}
    >
      <div className="max-w-6xl mx-auto w-full px-6 flex items-center justify-between">
        {/* Logo */}
        <Logo size="sm" />

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={cn(
                'px-3 h-8 flex items-center text-sm transition-colors duration-150 rounded-md',
                'text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04]',
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-2">
          <Button variant="ghost" size="sm">
            Connexion
          </Button>
          <Button variant="primary" size="sm">
            Essai gratuit
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden w-8 h-8 flex items-center justify-center rounded-md text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04] transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            {isMobileMenuOpen ? (
              <path d="M2 2L14 14M14 2L2 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            ) : (
              <path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full inset-x-0 bg-[#111] border-b border-white/[0.07] px-6 py-4 flex flex-col gap-2 md:hidden"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="px-3 h-10 flex items-center text-sm text-zinc-400 hover:text-zinc-200 rounded-md hover:bg-white/[0.04] transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 border-t border-white/[0.06] flex flex-col gap-2">
            <Button variant="ghost" size="sm" className="justify-start">
              Connexion
            </Button>
            <Button variant="primary" size="sm" className="w-full justify-center">
              Essai gratuit
            </Button>
          </div>
        </motion.div>
      )}
    </header>
  )
}
