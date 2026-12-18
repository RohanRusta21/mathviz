import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ModuleShell from '../../components/ModuleShell'
import Panel from '../../components/Panel'
import Slider from '../../components/Slider'
import AnimatedNumber from '../../components/AnimatedNumber'
import { Box, Circle, Cone, Cylinder } from 'lucide-react'
import { topics } from '../../data/topics'

const topic = topics.find((t) => t.id === 'mensuration-3d')!

type ShapeId = 'cuboid' | 'cylinder' | 'cone' | 'sphere'

const SHAPES: { id: ShapeId; label: string; icon: typeof Box }[] = [
  { id: 'cuboid', label: 'Cube / Cuboid', icon: Box },
  { id: 'cylinder', label: 'Cylinder', icon: Cylinder },
  { id: 'cone', label: 'Cone', icon: Cone },
  { id: 'sphere', label: 'Sphere', icon: Circle },
]

export default function Mensuration3D() {
  const [shape, setShape] = useState<ShapeId>('cuboid')

  return (
    <ModuleShell topic={topic}>
      <div className="mb-6 flex flex-wrap gap-2">
        {SHAPES.map((s) => (
          <button
            key={s.id}
            onClick={() => setShape(s.id)}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
              shape === s.id
                ? 'bg-mint-500 text-ink-950'
                : 'border border-white/10 bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
            }`}
          >
            <s.icon className="h-4 w-4" />
            {s.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {shape === 'cuboid' && (
          <motion.div key="cuboid" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
            <CuboidModule />
          </motion.div>
        )}
        {shape === 'cylinder' && (
          <motion.div key="cylinder" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
            <CylinderModule />
          </motion.div>
        )}
        {shape === 'cone' && (
          <motion.div key="cone" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
            <ConeModule />
          </motion.div>
        )}
        {shape === 'sphere' && (
          <motion.div key="sphere" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
            <SphereModule />
          </motion.div>
        )}
      </AnimatePresence>
    </ModuleShell>
  )
}

function FormulaStat({ label, formula, value, unit }: { label: string; formula: string; value: number; unit: string }) {
  return (
    <div className="rounded-xl bg-white/5 p-4">
      <div className="text-xs font-semibold uppercase tracking-wide text-white/40">{label}</div>
      <div className="mt-1 font-mono text-xs text-white/50">{formula}</div>
      <div className="mt-1.5 font-mono text-xl font-bold text-mint-400">
        <AnimatedNumber value={value} decimals={2} /> <span className="text-sm font-medium text-white/50">{unit}</span>
      </div>
    </div>
  )
}

// ----------------------------- Cuboid (true CSS 3D) -----------------------------
function CuboidModule() {
  const [l, setL] = useState(5)
  const [b, setB] = useState(3.5)
  const [h, setH] = useState(3)
  const [cubeLock, setCubeLock] = useState(false)
  const [rotX, setRotX] = useState(-22)
  const [rotY, setRotY] = useState(35)
  const dragging = useRef(false)
  const last = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (cubeLock) {
      setB(l)
      setH(l)
    }
  }, [cubeLock, l])

  const SCALE = 24
  const w = l * SCALE
  const d = b * SCALE
  const ht = h * SCALE

  const volume = l * b * h
  const tsa = 2 * (l * b + b * h + h * l)

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true
    last.current = { x: e.clientX, y: e.clientY }
    ;(e.target as Element).setPointerCapture?.(e.pointerId)
  }
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return
    const dx = e.clientX - last.current.x
    const dy = e.clientY - last.current.y
    last.current = { x: e.clientX, y: e.clientY }
    setRotY((r) => r + dx * 0.4)
    setRotX((r) => Math.max(-80, Math.min(80, r - dy * 0.4)))
  }
  const onPointerUp = () => {
    dragging.current = false
  }

  const faceStyle = 'absolute flex items-center justify-center border border-white/15 text-xs font-mono text-white/70 backdrop-blur-[1px]'

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_1fr]">
      <Panel className="flex flex-col items-center justify-center" >
        <div
          className="perspective-1000 h-[340px] w-full cursor-grab touch-none select-none active:cursor-grabbing"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
        >
          <div className="flex h-full w-full items-center justify-center">
            <motion.div
              className="preserve-3d relative"
              style={{ width: w, height: ht }}
              animate={{ rotateX: rotX, rotateY: rotY }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            >
              {/* front */}
              <div className={faceStyle} style={{ width: w, height: ht, background: 'rgba(106,99,240,0.35)', transform: `translateZ(${d / 2}px)` }}>l × h</div>
              {/* back */}
              <div className={faceStyle} style={{ width: w, height: ht, background: 'rgba(106,99,240,0.18)', transform: `rotateY(180deg) translateZ(${d / 2}px)` }} />
              {/* right */}
              <div className={faceStyle} style={{ width: d, height: ht, background: 'rgba(255,107,74,0.3)', transform: `rotateY(90deg) translateZ(${w / 2}px)`, left: (w - d) / 2 }}>b × h</div>
              {/* left */}
              <div className={faceStyle} style={{ width: d, height: ht, background: 'rgba(255,107,74,0.16)', transform: `rotateY(-90deg) translateZ(${w / 2}px)`, left: (w - d) / 2 }} />
              {/* top */}
              <div className={faceStyle} style={{ width: w, height: d, background: 'rgba(34,196,155,0.3)', transform: `rotateX(90deg) translateZ(${ht / 2}px)`, top: (ht - d) / 2 }}>l × b</div>
              {/* bottom */}
              <div className={faceStyle} style={{ width: w, height: d, background: 'rgba(34,196,155,0.14)', transform: `rotateX(-90deg) translateZ(${ht / 2}px)`, top: (ht - d) / 2 }} />
            </motion.div>
          </div>
        </div>
        <p className="mt-1 text-xs text-white/40">Drag to rotate</p>
      </Panel>

      <div className="flex flex-col gap-4">
        <Panel>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-white/50">Dimensions</h3>
            <label className="flex items-center gap-2 text-xs text-white/60">
              <input type="checkbox" checked={cubeLock} onChange={(e) => setCubeLock(e.target.checked)} className="accent-brand-500" />
              Cube (l = b = h)
            </label>
          </div>
          <div className="flex flex-col gap-4">
            <Slider label="Length (l)" value={l} min={1} max={10} step={0.1} onChange={setL} format={(v) => `${v.toFixed(1)} cm`} accentColor="#6a63f0" />
            <Slider label="Breadth (b)" value={b} min={1} max={10} step={0.1} onChange={setB} format={(v) => `${v.toFixed(1)} cm`} accentColor="#ff6b4a" />
            <Slider label="Height (h)" value={h} min={1} max={10} step={0.1} onChange={setH} format={(v) => `${v.toFixed(1)} cm`} accentColor="#22c49b" />
          </div>
        </Panel>

        <Panel className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <FormulaStat label="Volume" formula="V = l × b × h" value={volume} unit="cm³" />
          <FormulaStat label="Total Surface Area" formula="TSA = 2(lb + bh + hl)" value={tsa} unit="cm²" />
        </Panel>
      </div>
    </div>
  )
}

// ----------------------------- Cylinder -----------------------------
function CylinderModule() {
  const [r, setR] = useState(3)
  const [h, setH] = useState(6)
  const [net, setNet] = useState(false)

  const SCALE = 18
  const R = r * SCALE
  const H = h * SCALE

  const volume = Math.PI * r * r * h
  const csa = 2 * Math.PI * r * h
  const tsa = 2 * Math.PI * r * (h + r)
  const circumference = 2 * Math.PI * R

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_1fr]">
      <Panel className="flex flex-col items-center">
        <div className="mb-3 flex gap-2 self-end">
          <button
            onClick={() => setNet(false)}
            className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${!net ? 'bg-mint-500 text-ink-950' : 'bg-white/5 text-white/50'}`}
          >
            3D view
          </button>
          <button
            onClick={() => setNet(true)}
            className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${net ? 'bg-mint-500 text-ink-950' : 'bg-white/5 text-white/50'}`}
          >
            Unrolled net
          </button>
        </div>

        <div className="relative flex h-[320px] w-full items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            {!net ? (
              <motion.svg key="3d" viewBox="0 0 320 320" className="h-full w-full max-w-[320px]" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.3 }}>
                <defs>
                  <linearGradient id="cylSide" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#1a6f5c" />
                    <stop offset="45%" stopColor="#4ddbb5" />
                    <stop offset="100%" stopColor="#1a6f5c" />
                  </linearGradient>
                  <radialGradient id="cylTop" cx="40%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#8af0d6" />
                    <stop offset="100%" stopColor="#22c49b" />
                  </radialGradient>
                </defs>
                {(() => {
                  const cx = 160
                  const topY = 160 - H / 2
                  const botY = 160 + H / 2
                  const ry = Math.max(12, R * 0.38)
                  return (
                    <>
                      <rect x={cx - R} y={topY} width={R * 2} height={H} fill="url(#cylSide)" />
                      <ellipse cx={cx} cy={botY} rx={R} ry={ry} fill="#154d40" />
                      <ellipse cx={cx} cy={topY} rx={R} ry={ry} fill="url(#cylTop)" stroke="#0e3b31" strokeWidth={1.5} />
                      <text x={cx} y={topY - ry - 12} textAnchor="middle" fill="#ffab19" fontSize={13} fontFamily="monospace">r = {r.toFixed(1)}</text>
                      <line x1={cx} y1={topY} x2={cx} y2={botY} stroke="white" strokeOpacity={0.35} strokeDasharray="4 4" />
                      <text x={cx + 14} y={(topY + botY) / 2} fill="#a3a9ff" fontSize={13} fontFamily="monospace">h = {h.toFixed(1)}</text>
                    </>
                  )
                })()}
              </motion.svg>
            ) : (
              <motion.svg key="net" viewBox="0 0 420 220" className="h-full w-full max-w-[420px]" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.3 }}>
                {(() => {
                  const rectW = Math.min(circumference, 240)
                  const rectH = Math.min(H, 120)
                  const capR = Math.min(R, 34)
                  const rectX = 70
                  const rectY = 110 - rectH / 2
                  return (
                    <>
                      <circle cx={30} cy={110} r={capR} fill="#1a6f5c" stroke="#4ddbb5" strokeWidth={2} />
                      <rect x={rectX} y={rectY} width={rectW} height={rectH} fill="#22c49b" fillOpacity={0.35} stroke="#4ddbb5" strokeWidth={2} />
                      <circle cx={rectX + rectW + 40} cy={110} r={capR} fill="#1a6f5c" stroke="#4ddbb5" strokeWidth={2} />
                      <text x={30} y={110 + capR + 16} textAnchor="middle" fill="#a3a9ff" fontSize={11} fontFamily="monospace">πr²</text>
                      <text x={rectX + rectW / 2} y={rectY - 10} textAnchor="middle" fill="#ffab19" fontSize={11} fontFamily="monospace">circumference = 2πr</text>
                      <text x={rectX + rectW / 2} y={110 + 4} textAnchor="middle" fill="white" fontSize={11} fontFamily="monospace">h</text>
                      <text x={rectX + rectW + 40} y={110 + capR + 16} textAnchor="middle" fill="#a3a9ff" fontSize={11} fontFamily="monospace">πr²</text>
                    </>
                  )
                })()}
              </motion.svg>
            )}
          </AnimatePresence>
        </div>
        <p className="mt-1 text-xs text-white/40">
          {net ? 'Unroll the curved surface: it becomes a rectangle, with two circles for the caps.' : 'The lateral surface, flattened, is a rectangle of width 2πr and height h.'}
        </p>
      </Panel>

      <div className="flex flex-col gap-4">
        <Panel>
          <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wide text-white/50">Dimensions</h3>
          <div className="flex flex-col gap-4">
            <Slider label="Radius (r)" value={r} min={1} max={8} step={0.1} onChange={setR} format={(v) => `${v.toFixed(1)} cm`} accentColor="#22c49b" />
            <Slider label="Height (h)" value={h} min={1} max={12} step={0.1} onChange={setH} format={(v) => `${v.toFixed(1)} cm`} accentColor="#a3a9ff" />
          </div>
        </Panel>
        <Panel className="grid grid-cols-1 gap-3">
          <FormulaStat label="Volume" formula="V = πr²h" value={volume} unit="cm³" />
          <FormulaStat label="Curved Surface Area" formula="CSA = 2πrh" value={csa} unit="cm²" />
          <FormulaStat label="Total Surface Area" formula="TSA = 2πr(h + r)" value={tsa} unit="cm²" />
        </Panel>
      </div>
    </div>
  )
}

// ----------------------------- Cone -----------------------------
function ConeModule() {
  const [r, setR] = useState(3)
  const [h, setH] = useState(6)
  const [net, setNet] = useState(false)

  const l = Math.sqrt(r * r + h * h)
  const volume = (1 / 3) * Math.PI * r * r * h
  const csa = Math.PI * r * l
  const tsa = Math.PI * r * (l + r)

  const SCALE = 18
  const R = r * SCALE
  const H = h * SCALE
  const L = l * SCALE
  const sectorAngle = Math.min(360, (r / l) * 360)

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_1fr]">
      <Panel className="flex flex-col items-center">
        <div className="mb-3 flex gap-2 self-end">
          <button onClick={() => setNet(false)} className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${!net ? 'bg-mint-500 text-ink-950' : 'bg-white/5 text-white/50'}`}>3D view</button>
          <button onClick={() => setNet(true)} className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${net ? 'bg-mint-500 text-ink-950' : 'bg-white/5 text-white/50'}`}>Unrolled net</button>
        </div>
        <div className="relative flex h-[320px] w-full items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            {!net ? (
              <motion.svg key="3d" viewBox="0 0 320 320" className="h-full w-full max-w-[320px]" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.3 }}>
                <defs>
                  <linearGradient id="coneSide" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#c23a1c" />
                    <stop offset="50%" stopColor="#ff8a6b" />
                    <stop offset="100%" stopColor="#c23a1c" />
                  </linearGradient>
                </defs>
                {(() => {
                  const cx = 160
                  const apexY = 160 - H / 2
                  const baseY = 160 + H / 2
                  const ry = Math.max(10, R * 0.35)
                  return (
                    <>
                      <ellipse cx={cx} cy={baseY} rx={R} ry={ry} fill="#7a2410" />
                      <path d={`M ${cx} ${apexY} L ${cx - R} ${baseY} A ${R} ${ry} 0 0 0 ${cx + R} ${baseY} Z`} fill="url(#coneSide)" />
                      <line x1={cx} y1={apexY} x2={cx - R} y2={baseY} stroke="white" strokeOpacity={0.3} strokeDasharray="3 4" />
                      <text x={(cx + cx - R) / 2 - 36} y={apexY + (baseY - apexY) * 0.4} fill="#ffab19" fontSize={12} fontFamily="monospace">l = {l.toFixed(1)}</text>
                      <line x1={cx} y1={apexY} x2={cx} y2={baseY} stroke="white" strokeOpacity={0.3} strokeDasharray="3 4" />
                      <text x={cx + 10} y={apexY + (baseY - apexY) * 0.7} fill="#a3a9ff" fontSize={12} fontFamily="monospace">h = {h.toFixed(1)}</text>
                      <text x={cx} y={baseY + ry + 16} textAnchor="middle" fill="#4ddbb5" fontSize={12} fontFamily="monospace">r = {r.toFixed(1)}</text>
                    </>
                  )
                })()}
              </motion.svg>
            ) : (
              <motion.svg key="net" viewBox="0 0 320 320" className="h-full w-full max-w-[320px]" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.3 }}>
                {(() => {
                  const cx = 140
                  const cy = 160
                  const radius = Math.min(L, 110)
                  const startAngle = -90 - sectorAngle / 2
                  const endAngle = -90 + sectorAngle / 2
                  const p1 = pointOnCircle(cx, cy, radius, startAngle)
                  const p2 = pointOnCircle(cx, cy, radius, endAngle)
                  const largeArc = sectorAngle > 180 ? 1 : 0
                  const baseCircleR = Math.min(R, 34)
                  return (
                    <>
                      <path d={`M ${cx} ${cy} L ${p1.x} ${p1.y} A ${radius} ${radius} 0 ${largeArc} 1 ${p2.x} ${p2.y} Z`} fill="#ff8a6b" fillOpacity={0.35} stroke="#ff8a6b" strokeWidth={2} />
                      <text x={cx} y={cy - radius - 14} textAnchor="middle" fill="#ffab19" fontSize={11} fontFamily="monospace">slant l, sector angle = (r/l)×360°</text>
                      <circle cx={cx + radius + 70} cy={cy} r={baseCircleR} fill="#7a2410" stroke="#ff8a6b" strokeWidth={2} />
                      <text x={cx + radius + 70} y={cy + baseCircleR + 16} textAnchor="middle" fill="#4ddbb5" fontSize={11} fontFamily="monospace">base, πr²</text>
                    </>
                  )
                })()}
              </motion.svg>
            )}
          </AnimatePresence>
        </div>
        <p className="mt-1 text-xs text-white/40">
          {net ? 'The curved surface unrolls into a sector of radius l (slant height), plus the base circle.' : 'Slant height l = √(r² + h²) — the same Pythagoras idea as the right-triangle module.'}
        </p>
      </Panel>

      <div className="flex flex-col gap-4">
        <Panel>
          <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wide text-white/50">Dimensions</h3>
          <div className="flex flex-col gap-4">
            <Slider label="Radius (r)" value={r} min={1} max={8} step={0.1} onChange={setR} format={(v) => `${v.toFixed(1)} cm`} accentColor="#4ddbb5" />
            <Slider label="Height (h)" value={h} min={1} max={12} step={0.1} onChange={setH} format={(v) => `${v.toFixed(1)} cm`} accentColor="#ff8a6b" />
          </div>
        </Panel>
        <Panel className="grid grid-cols-1 gap-3">
          <FormulaStat label="Slant height" formula="l = √(r² + h²)" value={l} unit="cm" />
          <FormulaStat label="Volume" formula="V = ⅓πr²h" value={volume} unit="cm³" />
          <FormulaStat label="Curved Surface Area" formula="CSA = πrl" value={csa} unit="cm²" />
          <FormulaStat label="Total Surface Area" formula="TSA = πr(l + r)" value={tsa} unit="cm²" />
        </Panel>
      </div>
    </div>
  )
}

function pointOnCircle(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

// ----------------------------- Sphere -----------------------------
function SphereModule() {
  const [r, setR] = useState(4)
  const volume = (4 / 3) * Math.PI * r * r * r
  const sa = 4 * Math.PI * r * r
  const SCALE = 20
  const R = Math.min(r * SCALE, 130)

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_1fr]">
      <Panel className="flex flex-col items-center justify-center">
        <svg viewBox="0 0 320 320" className="h-[320px] w-full max-w-[320px]">
          <defs>
            <radialGradient id="sphereGrad" cx="38%" cy="32%" r="70%">
              <stop offset="0%" stopColor="#ffe8b0" />
              <stop offset="35%" stopColor="#ffab19" />
              <stop offset="100%" stopColor="#8a5700" />
            </radialGradient>
          </defs>
          <motion.circle
            cx={160} cy={160}
            animate={{ r: R }}
            transition={{ type: 'spring', stiffness: 150, damping: 20 }}
            fill="url(#sphereGrad)"
          />
          <motion.ellipse
            cx={160} cy={160}
            animate={{ rx: R, ry: R * 0.3 }}
            transition={{ type: 'spring', stiffness: 150, damping: 20 }}
            fill="none" stroke="white" strokeOpacity={0.2} strokeWidth={1.5}
          />
          <motion.ellipse
            cx={160} cy={160}
            animate={{ rx: R * 0.3, ry: R }}
            transition={{ type: 'spring', stiffness: 150, damping: 20 }}
            fill="none" stroke="white" strokeOpacity={0.15} strokeWidth={1.5}
          />
        </svg>
        <p className="mt-1 max-w-sm text-center text-xs text-white/40">
          A sphere's curved surface can't be unrolled flat without stretching — that's why every world map distorts the continents a little.
        </p>
      </Panel>

      <div className="flex flex-col gap-4">
        <Panel>
          <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wide text-white/50">Dimensions</h3>
          <Slider label="Radius (r)" value={r} min={1} max={8} step={0.1} onChange={setR} format={(v) => `${v.toFixed(1)} cm`} accentColor="#ffab19" />
        </Panel>
        <Panel className="grid grid-cols-1 gap-3">
          <FormulaStat label="Volume" formula="V = (4/3)πr³" value={volume} unit="cm³" />
          <FormulaStat label="Surface Area" formula="SA = 4πr²" value={sa} unit="cm²" />
        </Panel>
      </div>
    </div>
  )
}
