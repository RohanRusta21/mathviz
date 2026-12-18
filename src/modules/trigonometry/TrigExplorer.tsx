import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import ModuleShell from '../../components/ModuleShell'
import Panel from '../../components/Panel'
import AnimatedNumber from '../../components/AnimatedNumber'
import { topics } from '../../data/topics'

const topic = topics.find((t) => t.id === 'trig-explorer')!

const SIZE = 300
const R = 110
const CX = SIZE / 2
const CY = SIZE / 2

const SNAP_ANGLES = [0, 30, 45, 60, 90]

function polarToCartesian(angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180
  return { x: CX + R * Math.cos(rad), y: CY - R * Math.sin(rad) }
}

export default function TrigExplorer() {
  const [theta, setTheta] = useState(45)
  const svgRef = useRef<SVGSVGElement>(null)
  const dragging = useRef(false)

  const updateFromPointer = useCallback((clientX: number, clientY: number) => {
    const svg = svgRef.current
    if (!svg) return
    const rect = svg.getBoundingClientRect()
    const scale = SIZE / rect.width
    const x = (clientX - rect.left) * scale - CX
    const y = CY - (clientY - rect.top) * scale
    let angle = (Math.atan2(y, x) * 180) / Math.PI
    angle = Math.max(0, Math.min(90, angle))
    setTheta(Math.round(angle))
  }, [])

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (!dragging.current) return
      updateFromPointer(e.clientX, e.clientY)
    }
    const up = () => {
      dragging.current = false
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
  }, [updateFromPointer])

  const rad = (theta * Math.PI) / 180
  const sin = Math.sin(rad)
  const cos = Math.cos(rad)
  const tan = theta === 90 ? Infinity : Math.tan(rad)

  const handlePos = polarToCartesian(theta)

  // Right triangle panel geometry
  const TRI_H = 220 // hypotenuse length in px
  const triOpp = TRI_H * sin
  const triAdj = TRI_H * cos
  const triOriginX = 40
  const triOriginY = 260
  const rightAngleX = triOriginX + triAdj
  const rightAngleY = triOriginY
  const topX = triOriginX + triAdj
  const topY = triOriginY - triOpp

  const ratioRows: { label: string; value: number; formula: string }[] = [
    { label: 'sin θ', value: sin, formula: 'opposite / hypotenuse' },
    { label: 'cos θ', value: cos, formula: 'adjacent / hypotenuse' },
    { label: 'tan θ', value: tan, formula: 'opposite / adjacent' },
    { label: 'cosec θ', value: 1 / sin, formula: '1 / sin θ' },
    { label: 'sec θ', value: 1 / cos, formula: '1 / cos θ' },
    { label: 'cot θ', value: 1 / tan, formula: '1 / tan θ' },
  ]

  return (
    <ModuleShell topic={topic}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1fr_1fr]">
        {/* Unit circle */}
        <Panel className="flex flex-col items-center">
          <h3 className="mb-3 self-start font-display text-sm font-semibold uppercase tracking-wide text-white/50">
            Unit Circle
          </h3>
          <svg ref={svgRef} viewBox={`0 0 ${SIZE} ${SIZE}`} className="w-full max-w-[280px] touch-none select-none">
            <circle cx={CX} cy={CY} r={R} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth={1.5} />
            <line x1={CX - R - 10} y1={CY} x2={CX + R + 10} y2={CY} stroke="rgba(255,255,255,0.25)" strokeWidth={1.5} />
            <line x1={CX} y1={CY - R - 10} x2={CX} y2={CY + R + 10} stroke="rgba(255,255,255,0.25)" strokeWidth={1.5} />

            {/* radius line */}
            <motion.line
              x1={CX} y1={CY}
              animate={{ x2: handlePos.x, y2: handlePos.y }}
              transition={{ type: 'spring', stiffness: 200, damping: 26 }}
              stroke="#8184fb" strokeWidth={2.5}
            />
            {/* sin drop (vertical) */}
            <motion.line
              animate={{ x1: handlePos.x, y1: handlePos.y, x2: handlePos.x, y2: CY }}
              transition={{ type: 'spring', stiffness: 200, damping: 26 }}
              stroke="#ff6b4a" strokeWidth={3} strokeLinecap="round"
            />
            {/* cos drop (horizontal) */}
            <motion.line
              animate={{ x1: CX, y1: CY, x2: handlePos.x, y2: CY }}
              transition={{ type: 'spring', stiffness: 200, damping: 26 }}
              stroke="#22c49b" strokeWidth={3} strokeLinecap="round"
            />
            {/* angle arc */}
            <motion.path
              animate={{ d: describeArc(CX, CY, 26, 0, theta) }}
              stroke="#ffab19" strokeWidth={2} fill="none"
            />

            <motion.circle
              animate={{ cx: handlePos.x, cy: handlePos.y }}
              transition={{ type: 'spring', stiffness: 200, damping: 26 }}
              r={10} fill="#6a63f0" stroke="white" strokeWidth={2.5}
              className="cursor-grab active:cursor-grabbing"
              onPointerDown={(e) => {
                dragging.current = true
                ;(e.target as Element).setPointerCapture?.(e.pointerId)
              }}
            />
          </svg>
          <p className="mt-2 text-center text-xs text-white/40">Drag the purple dot, or use the angle buttons below.</p>
        </Panel>

        {/* Right triangle */}
        <Panel className="flex flex-col items-center">
          <h3 className="mb-3 self-start font-display text-sm font-semibold uppercase tracking-wide text-white/50">
            Right Triangle
          </h3>
          <svg viewBox="0 0 300 300" className="w-full max-w-[280px]">
            <motion.polygon
              animate={{ points: `${triOriginX},${triOriginY} ${rightAngleX},${rightAngleY} ${topX},${topY}` }}
              transition={{ type: 'spring', stiffness: 200, damping: 26 }}
              fill="rgba(106,99,240,0.12)" stroke="#a3a9ff" strokeWidth={2.5} strokeLinejoin="round"
            />
            {/* right angle marker */}
            <motion.rect
              animate={{ x: rightAngleX - 12, y: rightAngleY - 12 }}
              width={12} height={12} fill="none" stroke="white" strokeOpacity={0.4} strokeWidth={1.5}
            />
            {/* angle label at origin */}
            <text x={triOriginX + 26} y={triOriginY - 10} fill="#ffab19" fontSize={14} fontWeight={700}>
              θ = {theta}°
            </text>
            <text x={rightAngleX + 10} y={(rightAngleY + topY) / 2} fill="#ff6b4a" fontSize={12} fontFamily="monospace">
              opp {triOpp.toFixed(0)}
            </text>
            <text x={(triOriginX + rightAngleX) / 2 - 16} y={triOriginY + 18} fill="#22c49b" fontSize={12} fontFamily="monospace">
              adj {triAdj.toFixed(0)}
            </text>
            <text x={(triOriginX + topX) / 2 - 42} y={(triOriginY + topY) / 2 - 10} fill="#a3a9ff" fontSize={12} fontFamily="monospace">
              hyp {TRI_H}
            </text>
          </svg>
        </Panel>

        {/* Values + controls */}
        <div className="flex flex-col gap-4">
          <Panel>
            <div className="mb-3 flex items-center justify-between">
              <span className="font-display text-sm font-semibold uppercase tracking-wide text-white/50">Angle</span>
              <span className="font-mono text-xl font-bold text-gold-400">{theta}°</span>
            </div>
            <input
              type="range"
              min={0}
              max={90}
              step={1}
              value={theta}
              onChange={(e) => setTheta(parseInt(e.target.value))}
              className="slider-input h-2 w-full cursor-pointer appearance-none rounded-full"
              style={{ background: `linear-gradient(to right, #ffab19 ${theta}%, rgba(255,255,255,0.1) ${theta}%)` }}
            />
            <div className="mt-3 flex flex-wrap gap-1.5">
              {SNAP_ANGLES.map((a) => (
                <button
                  key={a}
                  onClick={() => setTheta(a)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    theta === a ? 'bg-gold-500 text-ink-950' : 'bg-white/5 text-white/60 hover:bg-white/10'
                  }`}
                >
                  {a}°
                </button>
              ))}
            </div>
          </Panel>

          <Panel className="flex-1">
            <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-wide text-white/50">Trig Ratios</h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3">
              {ratioRows.map((row) => (
                <div key={row.label}>
                  <div className="font-mono text-sm text-white/40">{row.label}</div>
                  <div className="font-mono text-lg font-semibold text-white">
                    {!isFinite(row.value) ? (
                      <span className="text-coral-400">undefined</span>
                    ) : (
                      <AnimatedNumber value={row.value} decimals={3} />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </ModuleShell>
  )
}

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToPoint(cx, cy, r, endAngle)
  const end = polarToPoint(cx, cy, r, startAngle)
  const largeArcFlag = endAngle - startAngle <= 180 ? 0 : 1
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y} L ${cx} ${cy} Z`
}

function polarToPoint(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180
  return { x: cx + r * Math.cos(rad), y: cy - r * Math.sin(rad) }
}
