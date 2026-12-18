import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export default function NavBar() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-ink-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <Link to="/" className="group flex items-center gap-2.5">
          <motion.div
            whileHover={{ rotate: 12, scale: 1.08 }}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-coral-500 text-lg font-bold text-white shadow-lg shadow-brand-900/40"
          >
            π
          </motion.div>
          <span className="font-display text-lg font-semibold tracking-tight text-white">
            Math<span className="text-gradient">Verse</span>
          </span>
        </Link>

        {!isHome && (
          <Link
            to="/"
            className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-white/80 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
          >
            <Sparkles className="h-3.5 w-3.5" />
            All Topics
          </Link>
        )}
      </div>
    </header>
  )
}
