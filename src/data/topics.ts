import {
  Sigma,
  Triangle,
  Box,
  Ruler,
  Dices,
  BarChart3,
  CircleDot,
  Hash,
  type LucideIcon,
} from 'lucide-react'

export type Subject = 'Algebra' | 'Trigonometry' | 'Mensuration' | 'Geometry' | 'Statistics' | 'Number Systems'

export interface Topic {
  id: string
  title: string
  subject: Subject
  classRange: string
  description: string
  path: string
  icon: LucideIcon
  accent: 'brand' | 'coral' | 'mint' | 'gold'
  ready: boolean
}

export const accentClasses: Record<Topic['accent'], {
  text: string
  bg: string
  border: string
  glow: string
  solidBg: string
}> = {
  brand: {
    text: 'text-brand-300',
    bg: 'bg-brand-500/10',
    border: 'border-brand-500/30',
    glow: 'shadow-[0_0_60px_-15px_rgba(106,99,240,0.6)]',
    solidBg: 'bg-brand-500',
  },
  coral: {
    text: 'text-coral-400',
    bg: 'bg-coral-500/10',
    border: 'border-coral-500/30',
    glow: 'shadow-[0_0_60px_-15px_rgba(255,107,74,0.55)]',
    solidBg: 'bg-coral-500',
  },
  mint: {
    text: 'text-mint-400',
    bg: 'bg-mint-500/10',
    border: 'border-mint-500/30',
    glow: 'shadow-[0_0_60px_-15px_rgba(34,196,155,0.55)]',
    solidBg: 'bg-mint-500',
  },
  gold: {
    text: 'text-gold-400',
    bg: 'bg-gold-500/10',
    border: 'border-gold-500/30',
    glow: 'shadow-[0_0_60px_-15px_rgba(255,171,25,0.55)]',
    solidBg: 'bg-gold-500',
  },
}

export const topics: Topic[] = [
  {
    id: 'linear-equations',
    title: 'Linear Equations Playground',
    subject: 'Algebra',
    classRange: 'Class 7-9',
    description: 'Drag the slope and intercept of y = mx + c and watch the line transform in real time. Solve equations step by step.',
    path: '/algebra/linear-equations',
    icon: Sigma,
    accent: 'brand',
    ready: true,
  },
  {
    id: 'trig-explorer',
    title: 'Trigonometric Ratios Explorer',
    subject: 'Trigonometry',
    classRange: 'Class 9-10',
    description: 'Rotate a right triangle and the unit circle together. See sin, cos and tan update live as the angle changes.',
    path: '/trigonometry/explorer',
    icon: Triangle,
    accent: 'coral',
    ready: true,
  },
  {
    id: 'mensuration-3d',
    title: '3D Shapes & Mensuration',
    subject: 'Mensuration',
    classRange: 'Class 8-10',
    description: 'Spin cubes, cylinders, cones and spheres. Adjust dimensions and watch volume & surface area formulas come alive.',
    path: '/mensuration/shapes',
    icon: Box,
    accent: 'mint',
    ready: true,
  },
  {
    id: 'pythagoras',
    title: "Pythagoras' Theorem, Visually",
    subject: 'Geometry',
    classRange: 'Class 7-10',
    description: 'Watch the classic square-on-each-side proof animate, then drag a right triangle to verify a² + b² = c² yourself.',
    path: '/geometry/pythagoras',
    icon: Ruler,
    accent: 'gold',
    ready: true,
  },
  {
    id: 'quadratics',
    title: 'Quadratic Equations & Parabolas',
    subject: 'Algebra',
    classRange: 'Class 10',
    description: 'See how a, b and c shape the parabola, and how the discriminant decides the number of roots.',
    path: '/algebra/quadratics',
    icon: Sigma,
    accent: 'brand',
    ready: false,
  },
  {
    id: 'circles',
    title: 'Circles, Chords & Tangents',
    subject: 'Geometry',
    classRange: 'Class 9-10',
    description: 'Explore theorems about angles, chords and tangents with a fully draggable circle.',
    path: '/geometry/circles',
    icon: CircleDot,
    accent: 'gold',
    ready: false,
  },
  {
    id: 'statistics',
    title: 'Mean, Median & Mode Lab',
    subject: 'Statistics',
    classRange: 'Class 9-10',
    description: 'Drag data points on a number line and watch measures of central tendency shift instantly.',
    path: '/statistics/central-tendency',
    icon: BarChart3,
    accent: 'mint',
    ready: false,
  },
  {
    id: 'probability',
    title: 'Probability with Dice & Cards',
    subject: 'Statistics',
    classRange: 'Class 9-10',
    description: 'Run thousands of simulated trials and watch experimental probability converge to the theoretical value.',
    path: '/statistics/probability',
    icon: Dices,
    accent: 'coral',
    ready: false,
  },
  {
    id: 'number-systems',
    title: 'Number Line & Rational Numbers',
    subject: 'Number Systems',
    classRange: 'Class 6-9',
    description: 'Zoom into the number line to see where integers, rationals and irrationals like √2 actually live.',
    path: '/numbers/number-line',
    icon: Hash,
    accent: 'brand',
    ready: false,
  },
]

export const subjects: Subject[] = ['Algebra', 'Trigonometry', 'Mensuration', 'Geometry', 'Statistics', 'Number Systems']
