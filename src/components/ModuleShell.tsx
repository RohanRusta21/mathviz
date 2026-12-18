import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import type { Topic } from '../data/topics'
import { accentClasses } from '../data/topics'

export default function ModuleShell({ topic, children }: { topic: Topic; children: ReactNode }) {
  const accent = accentClasses[topic.accent]
  const Icon = topic.icon

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-10">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="mb-8 flex flex-wrap items-start justify-between gap-4"
      >
        <div>
          <div className="mb-3 flex items-center gap-2.5">
            <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${accent.bg} ${accent.text}`}>
              <Icon className="h-5 w-5" />
            </span>
            <span className={`rounded-full border ${accent.border} ${accent.bg} px-3 py-1 text-xs font-semibold uppercase tracking-wide ${accent.text}`}>
              {topic.subject} · {topic.classRange}
            </span>
          </div>
          <h1 className="font-display text-3xl font-semibold text-white sm:text-4xl">{topic.title}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/60 sm:text-base">{topic.description}</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    </div>
  )
}
