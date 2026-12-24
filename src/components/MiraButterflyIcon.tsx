import { useId } from 'react'

export function MiraButterflyIcon({
  className = 'h-11 w-12 sm:h-10 sm:w-11',
}: {
  className?: string
}) {
  const uid = useId().replace(/:/g, '')
  const topL = `${uid}-topL`
  const topR = `${uid}-topR`
  const foldL = `${uid}-foldL`
  const foldR = `${uid}-foldR`
  const botL = `${uid}-botL`
  const botR = `${uid}-botR`
  const body = `${uid}-body`

  return (
    <svg
      viewBox="0 0 96 84"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 overflow-visible drop-shadow-sm ${className}`}
    >
      <defs>
        <linearGradient id={topL} x1="12" y1="16" x2="46" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F472B6" />
          <stop offset="55%" stopColor="#DB2777" />
          <stop offset="100%" stopColor="#9D174D" />
        </linearGradient>
        <linearGradient id={topR} x1="84" y1="16" x2="50" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F472B6" />
          <stop offset="55%" stopColor="#DB2777" />
          <stop offset="100%" stopColor="#9D174D" />
        </linearGradient>
        <linearGradient id={foldL} x1="16" y1="30" x2="45" y2="43" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FBCFE8" />
          <stop offset="100%" stopColor="#BE185D" />
        </linearGradient>
        <linearGradient id={foldR} x1="80" y1="30" x2="51" y2="43" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FBCFE8" />
          <stop offset="100%" stopColor="#BE185D" />
        </linearGradient>
        <linearGradient id={botL} x1="20" y1="44" x2="44" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E9D5FF" />
          <stop offset="55%" stopColor="#C084FC" />
          <stop offset="100%" stopColor="#86198F" />
        </linearGradient>
        <linearGradient id={botR} x1="76" y1="44" x2="52" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E9D5FF" />
          <stop offset="55%" stopColor="#C084FC" />
          <stop offset="100%" stopColor="#86198F" />
        </linearGradient>
        <linearGradient id={body} x1="48" y1="22" x2="48" y2="74" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#831843" />
          <stop offset="60%" stopColor="#581C87" />
          <stop offset="100%" stopColor="#3B0764" />
        </linearGradient>
      </defs>

      <path d="M44 26C41 18 36 12 31 11" stroke="#6B1045" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="30" cy="11" r="2.8" fill="#701A75" />
      <path d="M52 26C55 18 60 12 65 11" stroke="#6B1045" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="66" cy="11" r="2.8" fill="#701A75" />

      <path d="M45 45C31 44 19 52 23 64C27 74 42 70 46 53Z" fill={`url(#${botL})`} stroke="#86198F" strokeWidth="1.2" />
      <path d="M44 48C33 49 27 56 30 63C35 64 41 58 45 50Z" fill="#F3E8FF" fillOpacity="0.5" />
      <path d="M51 45C65 44 77 52 73 64C69 74 54 70 50 53Z" fill={`url(#${botR})`} stroke="#86198F" strokeWidth="1.2" />
      <path d="M52 48C63 49 69 56 66 63C61 64 55 58 51 50Z" fill="#F3E8FF" fillOpacity="0.5" />

      <path d="M45 41C42 20 21 8 11 19C5 27 12 46 44 44Z" fill={`url(#${topL})`} stroke="#9D174D" strokeWidth="1.2" />
      <path d="M44 42C36 27 21 20 14 27C10 34 19 45 44 44Z" fill={`url(#${foldL})`} fillOpacity="0.85" />
      <path d="M51 41C54 20 75 8 85 19C91 27 84 46 52 44Z" fill={`url(#${topR})`} stroke="#9D174D" strokeWidth="1.2" />
      <path d="M52 42C60 27 75 20 82 27C86 34 77 45 52 44Z" fill={`url(#${foldR})`} fillOpacity="0.85" />

      <ellipse cx="48" cy="30" rx="6.4" ry="6.8" fill={`url(#${body})`} />
      <path d="M43 33C43 44 45 62 48 73C51 62 53 44 53 33Z" fill={`url(#${body})`} />

      <path d="M44 29.8C44.5 28.4 46.2 28.4 46.7 29.8" stroke="#FDF4FF" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M49.3 29.8C49.8 28.4 51.5 28.4 52 29.8" stroke="#FDF4FF" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}
