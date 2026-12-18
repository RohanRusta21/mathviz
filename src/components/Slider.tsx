interface SliderProps {
  label: string
  value: number
  min: number
  max: number
  step?: number
  onChange: (value: number) => void
  format?: (value: number) => string
  accentColor?: string
}

export default function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  format,
  accentColor = '#6a63f0',
}: SliderProps) {
  const pct = ((value - min) / (max - min)) * 100

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium text-white/70">{label}</span>
        <span className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-xs font-semibold text-white">
          {format ? format(value) : value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="slider-input h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10"
        style={{
          background: `linear-gradient(to right, ${accentColor} ${pct}%, rgba(255,255,255,0.1) ${pct}%)`,
        }}
      />
    </div>
  )
}
