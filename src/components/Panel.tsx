import type { ReactNode } from 'react'

export default function Panel({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm sm:p-6 ${className}`}
    >
      {children}
    </div>
  )
}
