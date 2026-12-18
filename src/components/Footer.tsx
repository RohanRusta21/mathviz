import { Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 px-5 py-6 text-center">
      <p className="flex items-center justify-center gap-1.5 text-sm text-white/40">
        Made by Rohan with
        <Heart className="h-3.5 w-3.5 fill-coral-500 text-coral-500" />
      </p>
    </footer>
  )
}
