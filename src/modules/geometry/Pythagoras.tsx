import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ModuleShell from '../../components/ModuleShell'
import Panel from '../../components/Panel'
import AnimatedNumber from '../../components/AnimatedNumber'
import { topics } from '../../data/topics'

const topic = topics.find((t) => t.id === 'pythagoras')!

export default function Pythagoras() {
  const [showProof, setShowProof] = useState(true)

  return (
    <ModuleShell topic={topic}>
      <div className="mb-6 flex gap-2">
        <button
          onClick={() => setShowProof(true)}
          className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${showProof ? 'bg-gold-500 text-ink-950' : 'border border-white/10 bg-white/5 text-white/60 hover:bg-white/10'}`}
        >
          Watch the proof
        </button>
        <button
          onClick={() => setShowProof(false)}
          className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${!showProof ? 'bg-gold-500 text-ink-950' : 'border border-white/10 bg-white/5 text-white/60 hover:bg-white/10'}`}
        >
          Try it yourself
        </button>
      </div>

      <AnimatePresence mode="wait">
        {showProof ? (
          <motion.div key="proof" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <ProofAnimation />
          </motion.div>
        ) : (
          <motion.div key="interactive" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <InteractiveTriangle />
          </motion.div>
        )}
      </AnimatePresence>
    </ModuleShell>
  )
}

const A = 70
const B = 100

function ProofAnimation() {
  const [step, setStep] = useState(0)
  const maxStep = 3

  const c = Math.sqrt(A * A + B * B)
  const originX = 120
  const originY = 260

  // Right triangle vertices: right angle at (originX, originY)
  const p1 = { x: originX, y: originY } // right angle
  const p2 = { x: originX + B, y: originY } // along x
  const p3 = { x: originX, y: originY - A } // along y

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_1fr]">
      <Panel className="flex flex-col items-center">
        <svg viewBox="0 0 420 330" className="h-auto w-full max-w-[460px]">
          {/* triangle */}
          <polygon points={`${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y}`} fill="rgba(255,255,255,0.06)" stroke="white" strokeOpacity={0.5} strokeWidth={2} />
          <rect x={p1.x} y={p1.y - 12} width={12} height={12} fill="none" stroke="white" strokeOpacity={0.4} />

          {/* square on base (b) */}
          <AnimatePresence>
            {step >= 1 && (
              <motion.rect
                initial={{ opacity: 0, scale: 0.3 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 160, damping: 18 }}
                style={{ transformOrigin: `${(p1.x + p2.x) / 2}px ${p1.y}px` }}
                x={p1.x} y={p1.y} width={B} height={B}
                fill="rgba(34,196,155,0.25)" stroke="#22c49b" strokeWidth={2}
              />
            )}
          </AnimatePresence>
          {step >= 1 && (
            <text x={p1.x + B / 2} y={p1.y + B / 2 + 5} textAnchor="middle" fill="#22c49b" fontSize={14} fontFamily="monospace">b²</text>
          )}

          {/* square on height (a) */}
          <AnimatePresence>
            {step >= 2 && (
              <motion.rect
                initial={{ opacity: 0, scale: 0.3 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 160, damping: 18 }}
                style={{ transformOrigin: `${p1.x}px ${(p1.y + p3.y) / 2}px` }}
                x={p1.x - A} y={p3.y} width={A} height={A}
                fill="rgba(255,107,74,0.25)" stroke="#ff6b4a" strokeWidth={2}
              />
            )}
          </AnimatePresence>
          {step >= 2 && (
            <text x={p1.x - A / 2} y={(p1.y + p3.y) / 2 + 5} textAnchor="middle" fill="#ff6b4a" fontSize={14} fontFamily="monospace">a²</text>
          )}

          {/* square on hypotenuse (c) */}
          <AnimatePresence>
            {step >= 3 && (
              <motion.g initial={{ opacity: 0, scale: 0.3 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 160, damping: 18 }} style={{ transformOrigin: `${(p2.x + p3.x) / 2}px ${(p2.y + p3.y) / 2}px` }}>
                {(() => {
                  // vector from p2 to p3, rotate 90deg outward to build square
                  const dx = p3.x - p2.x
                  const dy = p3.y - p2.y
                  const nx = -dy
                  const ny = dx
                  const q1 = { x: p3.x + nx, y: p3.y + ny }
                  const q2 = { x: p2.x + nx, y: p2.y + ny }
                  return (
                    <>
                      <polygon
                        points={`${p2.x},${p2.y} ${p3.x},${p3.y} ${q1.x},${q1.y} ${q2.x},${q2.y}`}
                        fill="rgba(106,99,240,0.3)" stroke="#8184fb" strokeWidth={2}
                      />
                      <text x={(p2.x + p3.x + q1.x + q2.x) / 4} y={(p2.y + p3.y + q1.y + q2.y) / 4 + 5} textAnchor="middle" fill="#a3a9ff" fontSize={14} fontFamily="monospace">c²</text>
                    </>
                  )
                })()}
              </motion.g>
            )}
          </AnimatePresence>
        </svg>

        <div className="mt-4 flex gap-2">
          <button
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="rounded-lg bg-white/5 px-4 py-2 text-sm font-semibold text-white/70 transition hover:bg-white/10 disabled:opacity-30"
          >
            Back
          </button>
          <button
            onClick={() => setStep((s) => Math.min(maxStep, s + 1))}
            disabled={step === maxStep}
            className="rounded-lg bg-gold-500 px-5 py-2 text-sm font-semibold text-ink-950 transition hover:brightness-110 disabled:opacity-30"
          >
            {step === maxStep ? 'Done' : 'Next: ' + ['square on b', 'square on a', 'square on c'][step]}
          </button>
        </div>
      </Panel>

      <Panel>
        <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-wide text-white/50">The idea</h3>
        <div className="flex flex-col gap-3 text-sm leading-relaxed text-white/70">
          <p>In any right triangle, build a square on each side.</p>
          <p className={step >= 1 ? 'text-mint-400' : ''}>1. The square on the base has area <span className="font-mono">b²</span>.</p>
          <p className={step >= 2 ? 'text-coral-400' : ''}>2. The square on the height has area <span className="font-mono">a²</span>.</p>
          <p className={step >= 3 ? 'text-brand-300' : ''}>3. The square on the hypotenuse has area <span className="font-mono">c²</span>.</p>
          <div className="mt-2 rounded-xl bg-white/5 p-4 font-mono text-base">
            a² + b² = c²<br />
            <span className="text-white/50 text-sm">
              {A}² + {B}² = <AnimatedNumber value={A * A + B * B} decimals={0} /> = {c.toFixed(1)}²
            </span>
          </div>
          <p className="text-white/50">The two smaller squares together always cover exactly the same area as the big one.</p>
        </div>
      </Panel>
    </div>
  )
}

function InteractiveTriangle() {
  const [leg1, setLeg1] = useState({ x: 350, y: 140 })
  const svgRef = useRef<SVGSVGElement>(null)
  const dragging = useRef(false)

  const origin = { x: 90, y: 260 }

  const a = origin.y - leg1.y // vertical leg length (height)
  const b = leg1.x - origin.x // horizontal leg length (base)
  const hyp = Math.sqrt(a * a + b * b)

  const handleMove = (clientX: number, clientY: number) => {
    const svg = svgRef.current
    if (!svg) return
    const rect = svg.getBoundingClientRect()
    const scale = 460 / rect.width
    let x = (clientX - rect.left) * scale
    let y = (clientY - rect.top) * scale
    x = Math.max(origin.x + 60, Math.min(440, x))
    y = Math.max(40, Math.min(origin.y - 60, y))
    setLeg1({ x, y })
  }

  const unitsPerPx = 1 / 18 // for display in "cm"
  const aUnits = a * unitsPerPx
  const bUnits = b * unitsPerPx
  const cUnits = hyp * unitsPerPx

  const p1 = origin
  const p2 = { x: leg1.x, y: origin.y }
  const p3 = { x: leg1.x, y: leg1.y }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_1fr]">
      <Panel>
        <svg ref={svgRef} viewBox="0 0 460 320" className="h-auto w-full max-w-[460px] touch-none select-none">
          <polygon points={`${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y}`} fill="rgba(129,132,251,0.18)" stroke="#8184fb" strokeWidth={2.5} />
          <rect x={p2.x - 12} y={p2.y - 12} width={12} height={12} fill="none" stroke="white" strokeOpacity={0.4} />

          <text x={(p1.x + p2.x) / 2} y={p1.y + 22} textAnchor="middle" fill="#22c49b" fontSize={13} fontFamily="monospace">b = {bUnits.toFixed(1)}</text>
          <text x={p2.x + 14} y={(p2.y + p3.y) / 2} fill="#ff6b4a" fontSize={13} fontFamily="monospace">a = {aUnits.toFixed(1)}</text>
          <text x={(p1.x + p3.x) / 2 - 36} y={(p1.y + p3.y) / 2 - 10} fill="#a3a9ff" fontSize={13} fontFamily="monospace">c = {cUnits.toFixed(1)}</text>

          <circle
            cx={p3.x} cy={p3.y} r={11}
            fill="#ffab19" stroke="white" strokeWidth={2.5}
            className="cursor-grab active:cursor-grabbing"
            onPointerDown={(e) => {
              dragging.current = true
              ;(e.target as Element).setPointerCapture?.(e.pointerId)
            }}
            onPointerMove={(e) => {
              if (!dragging.current) return
              handleMove(e.clientX, e.clientY)
            }}
            onPointerUp={() => (dragging.current = false)}
          />
        </svg>
        <p className="mt-1 text-xs text-white/40">Drag the orange handle to reshape the triangle.</p>
      </Panel>

      <Panel>
        <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-wide text-white/50">Verify it yourself</h3>
        <div className="flex flex-col gap-3 font-mono text-sm">
          <Row label="a²" value={aUnits * aUnits} color="text-coral-400" />
          <Row label="b²" value={bUnits * bUnits} color="text-mint-400" />
          <Row label="a² + b²" value={aUnits * aUnits + bUnits * bUnits} color="text-white" bold />
          <Row label="c²" value={cUnits * cUnits} color="text-brand-300" bold />
        </div>
        <div className="mt-5 rounded-xl bg-mint-500/10 border border-mint-500/30 p-4 text-center">
          <span className="font-display text-sm font-semibold text-mint-400">
            No matter how you drag it, a² + b² always equals c². ✓
          </span>
        </div>
      </Panel>
    </div>
  )
}

function Row({ label, value, color, bold }: { label: string; value: number; color: string; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2">
      <span className="text-white/50">{label}</span>
      <span className={`${color} ${bold ? 'font-bold text-base' : ''}`}>
        <AnimatedNumber value={value} decimals={2} />
      </span>
    </div>
  )
}
