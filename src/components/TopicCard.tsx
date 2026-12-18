import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Lock } from 'lucide-react'
import type { Topic } from '../data/topics'
import { accentClasses } from '../data/topics'

export default function TopicCard({ topic, index }: { topic: Topic; index: number }) {
  const accent = accentClasses[topic.accent]
  const Icon = topic.icon

  const content = (
    <>
      <div className="flex items-start justify-between">
        <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${accent.bg} ${accent.text} ring-1 ring-inset ${accent.border}`}>
          <Icon className="h-5.5 w-5.5" />
        </span>
        {topic.ready ? (
          <ArrowUpRight className="h-5 w-5 text-white/30 transition group-hover:text-white/80" />
        ) : (
          <span className="flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white/40">
            <Lock className="h-2.5 w-2.5" /> Soon
          </span>
        )}
      </div>

      <h3 className="mt-4 font-display text-lg font-semibold text-white">{topic.title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-white/55">{topic.description}</p>

      <div className="mt-4 flex items-center gap-2 text-xs">
        <span className={`rounded-full ${accent.bg} ${accent.text} px-2.5 py-1 font-semibold`}>{topic.subject}</span>
        <span className="text-white/35">{topic.classRange}</span>
      </div>
    </>
  )

  const cardClass = `group relative flex h-full flex-col rounded-2xl border ${accent.border} bg-white/[0.03] p-5 transition-all duration-300`

  if (!topic.ready) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.45, delay: index * 0.04 }}
        className={`${cardClass} cursor-not-allowed opacity-60`}
      >
        {content}
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.04 }}
      whileHover={{ y: -4 }}
    >
      <Link to={topic.path} className={`${cardClass} hover:bg-white/[0.06] ${accent.glow} hover:shadow-xl`}>
        {content}
      </Link>
    </motion.div>
  )
}
