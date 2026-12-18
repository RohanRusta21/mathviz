import { useEffect, useState } from 'react'
import { motion, useSpring } from 'framer-motion'

export default function AnimatedNumber({
  value,
  decimals = 2,
  suffix = '',
  className = '',
}: {
  value: number
  decimals?: number
  suffix?: string
  className?: string
}) {
  const spring = useSpring(value, { stiffness: 140, damping: 22, mass: 0.6 })
  const [display, setDisplay] = useState(value.toFixed(decimals))

  useEffect(() => {
    spring.set(value)
  }, [value, spring])

  useEffect(() => {
    return spring.on('change', (latest) => {
      setDisplay(latest.toFixed(decimals))
    })
  }, [spring, decimals])

  return (
    <motion.span className={className}>
      {display}
      {suffix}
    </motion.span>
  )
}
