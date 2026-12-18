import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import TopicCard from '../components/TopicCard'
import { subjects, topics } from '../data/topics'

const FLOATERS = ['π', '∑', '√', 'θ', '∞', '%', 'x²', '∆']

export default function Home() {
  const [filter, setFilter] = useState<string>('All')

  const filtered = useMemo(
    () => (filter === 'All' ? topics : topics.filter((t) => t.subject === filter)),
    [filter],
  )

  const readyCount = topics.filter((t) => t.ready).length

  return (
    <div className="relative overflow-hidden">
      {/* Hero */}
      <section className="bg-grid relative px-5 pb-20 pt-20 sm:pt-28">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {FLOATERS.map((sym, i) => (
            <motion.span
              key={i}
              className="absolute select-none font-display text-5xl font-semibold text-white/[0.05]"
              style={{
                left: `${(i * 137) % 100}%`,
                top: `${(i * 71) % 100}%`,
              }}
              animate={{ y: [0, -22, 0], rotate: [0, i % 2 ? 8 : -8, 0] }}
              transition={{ duration: 7 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
            >
              {sym}
            </motion.span>
          ))}
        </div>

        <div className="relative mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/70"
          >
            Built for CBSE · Class 6 – 10
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl"
          >
            Maths you can <span className="text-gradient">see</span>, drag &amp; play with
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg"
          >
            Interactive visualisations for algebra, trigonometry, mensuration and geometry —
            built to make formulas click, not just memorise.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex items-center justify-center gap-3"
          >
            <a
              href="#topics"
              className="rounded-full bg-gradient-to-r from-brand-500 to-coral-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-900/40 transition hover:brightness-110"
            >
              Start exploring
            </a>
            <span className="text-sm text-white/40">{readyCount} interactive modules live</span>
          </motion.div>
        </div>
      </section>

      {/* Topics */}
      <section id="topics" className="mx-auto max-w-6xl px-5 pb-28">
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          {['All', ...subjects].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                filter === s
                  ? 'bg-white text-ink-950'
                  : 'border border-white/10 bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((topic, i) => (
            <TopicCard key={topic.id} topic={topic} index={i} />
          ))}
        </div>
      </section>
    </div>
  )
}
