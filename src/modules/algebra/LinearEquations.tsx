import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ModuleShell from '../../components/ModuleShell'
import Panel from '../../components/Panel'
import Slider from '../../components/Slider'
import AnimatedNumber from '../../components/AnimatedNumber'
import { topics } from '../../data/topics'

const topic = topics.find((t) => t.id === 'linear-equations')!

const WIDTH = 520
const HEIGHT = 420
const SCALE = 36 // px per unit
const CX = WIDTH / 2
const CY = HEIGHT / 2
const RANGE = Math.floor(WIDTH / 2 / SCALE)

function toPx(x: number, y: number) {
  return { px: CX + x * SCALE, py: CY - y * SCALE }
}

export default function LinearEquations() {
  const [m, setM] = useState(1)
  const [c, setC] = useState(1)
  const [targetX, setTargetX] = useState(3)

  const points = useMemo(() => {
    const p1 = toPx(-RANGE, m * -RANGE + c)
    const p2 = toPx(RANGE, m * RANGE + c)
    return { p1, p2 }
  }, [m, c])

  const yAtTarget = m * targetX + c
  const rootX = m !== 0 ? -c / m : null

  const gridLines = []
  for (let i = -RANGE; i <= RANGE; i++) {
    if (i === 0) continue
    gridLines.push(i)
  }

  return (
    <ModuleShell topic={topic}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_1fr]">
        {/* Graph */}
        <Panel className="flex flex-col items-center">
          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            className="h-auto w-full max-w-[520px]"
          >
            {/* grid */}
            {gridLines.map((i) => (
              <g key={i}>
                <line
                  x1={toPx(i, -RANGE).px} y1={0} x2={toPx(i, -RANGE).px} y2={HEIGHT}
                  stroke="rgba(255,255,255,0.06)" strokeWidth={1}
                />
                <line
                  x1={0} y1={toPx(0, i).py} x2={WIDTH} y2={toPx(0, i).py}
                  stroke="rgba(255,255,255,0.06)" strokeWidth={1}
                />
              </g>
            ))}

            {/* axes */}
            <line x1={0} y1={CY} x2={WIDTH} y2={CY} stroke="rgba(255,255,255,0.25)" strokeWidth={1.5} />
            <line x1={CX} y1={0} x2={CX} y2={HEIGHT} stroke="rgba(255,255,255,0.25)" strokeWidth={1.5} />

            {/* the line itself, animated */}
            <motion.line
              x1={points.p1.px}
              y1={points.p1.py}
              x2={points.p2.px}
              y2={points.p2.py}
              stroke="url(#lineGrad)"
              strokeWidth={3.5}
              strokeLinecap="round"
              initial={false}
              animate={{ x1: points.p1.px, y1: points.p1.py, x2: points.p2.px, y2: points.p2.py }}
              transition={{ type: 'spring', stiffness: 170, damping: 24 }}
            />
            <defs>
              <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#a3a9ff" />
                <stop offset="100%" stopColor="#ff8a6b" />
              </linearGradient>
            </defs>

            {/* y-intercept marker */}
            <motion.circle
              cx={CX}
              cy={toPx(0, c).py}
              r={6}
              fill="#ffab19"
              animate={{ cy: toPx(0, c).py }}
              transition={{ type: 'spring', stiffness: 170, damping: 24 }}
            />

            {/* root marker */}
            <AnimatePresence>
              {rootX !== null && Math.abs(rootX) <= RANGE && (
                <motion.circle
                  key="root"
                  cx={toPx(rootX, 0).px}
                  cy={CY}
                  r={6}
                  fill="#22c49b"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1, cx: toPx(rootX, 0).px }}
                  exit={{ scale: 0 }}
                  transition={{ type: 'spring', stiffness: 170, damping: 20 }}
                />
              )}
            </AnimatePresence>

            {/* target point */}
            {Math.abs(targetX) <= RANGE && Math.abs(yAtTarget) <= RANGE && (
              <motion.g
                animate={{ x: 0 }}
              >
                <motion.circle
                  cx={toPx(targetX, yAtTarget).px}
                  cy={toPx(targetX, yAtTarget).py}
                  r={7}
                  fill="#6a63f0"
                  stroke="white"
                  strokeWidth={2}
                  animate={{ cx: toPx(targetX, yAtTarget).px, cy: toPx(targetX, yAtTarget).py }}
                  transition={{ type: 'spring', stiffness: 170, damping: 22 }}
                />
              </motion.g>
            )}
          </svg>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-xs text-white/50">
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-gold-500" /> y-intercept (0, c)</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-mint-500" /> root (−c/m, 0)</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-brand-500" /> point at your x</span>
          </div>
        </Panel>

        {/* Controls */}
        <div className="flex flex-col gap-5">
          <Panel>
            <div className="mb-4 flex items-baseline gap-2 font-mono text-2xl font-semibold text-white">
              y = <span className="text-brand-300">{m.toFixed(1)}</span>x + <span className="text-gold-400">{c.toFixed(1)}</span>
            </div>
            <div className="flex flex-col gap-5">
              <Slider label="Slope (m)" value={m} min={-3} max={3} step={0.1} onChange={setM} format={(v) => v.toFixed(1)} accentColor="#6a63f0" />
              <Slider label="Intercept (c)" value={c} min={-8} max={8} step={0.5} onChange={setC} format={(v) => v.toFixed(1)} accentColor="#ffab19" />
            </div>
          </Panel>

          <Panel>
            <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-wide text-white/50">Solve for a point</h3>
            <Slider label="x" value={targetX} min={-RANGE} max={RANGE} step={1} onChange={setTargetX} accentColor="#8184fb" />
            <div className="mt-4 rounded-xl bg-white/5 p-4 font-mono text-sm leading-relaxed text-white/80">
              <div>y = {m.toFixed(1)} × ({targetX}) + {c.toFixed(1)}</div>
              <div>y = <AnimatedNumber value={m * targetX} decimals={1} /> + {c.toFixed(1)}</div>
              <div className="mt-1 text-lg font-semibold text-white">
                y = <AnimatedNumber value={yAtTarget} decimals={2} className="text-brand-300" />
              </div>
            </div>
          </Panel>

          <Panel>
            <h3 className="mb-2 font-display text-sm font-semibold uppercase tracking-wide text-white/50">Where does it cross x?</h3>
            <p className="text-sm text-white/60">
              Setting y = 0: 0 = mx + c → x = −c/m
            </p>
            <div className="mt-3 text-xl font-semibold text-mint-400">
              {m === 0 ? (
                <span className="text-white/40 text-sm font-normal">No single root — the line is flat.</span>
              ) : (
                <>x = <AnimatedNumber value={-c / m} decimals={2} /></>
              )}
            </div>
          </Panel>
        </div>
      </div>
    </ModuleShell>
  )
}
