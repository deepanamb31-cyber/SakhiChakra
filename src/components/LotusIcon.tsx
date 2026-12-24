export function LotusIcon({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 56"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Back outer petals */}
      <path
        d="M8 38C15 24 27 25 38 45C25 49 14 46 8 38Z"
        fill="#A855F7"
        fillOpacity="0.55"
      />
      <path
        d="M72 38C65 24 53 25 42 45C55 49 66 46 72 38Z"
        fill="#A855F7"
        fillOpacity="0.55"
      />
      {/* Mid petals */}
      <path
        d="M19 20C29 22 37 31 39 46C26 44 19 35 19 20Z"
        fill="url(#lotusLeft)"
      />
      <path
        d="M61 20C51 22 43 31 41 46C54 44 61 35 61 20Z"
        fill="url(#lotusRight)"
      />
      {/* Center petal */}
      <path
        d="M40 6C49 17 51 31 40 48C29 31 31 17 40 6Z"
        fill="url(#lotusCenter)"
      />
      <defs>
        <linearGradient id="lotusCenter" x1="40" y1="6" x2="40" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F472B6" />
          <stop offset="1" stopColor="#7E22CE" />
        </linearGradient>
        <linearGradient id="lotusLeft" x1="19" y1="20" x2="39" y2="46" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F9A8D4" />
          <stop offset="1" stopColor="#9333EA" />
        </linearGradient>
        <linearGradient id="lotusRight" x1="61" y1="20" x2="41" y2="46" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F9A8D4" />
          <stop offset="1" stopColor="#9333EA" />
        </linearGradient>
      </defs>
    </svg>
  )
}
