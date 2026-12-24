export function LotusIcon({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="32" cy="32" r="29" fill="#F3E8FF" />
      <path
        d="M32 13c5.5 7.5 7 16 0 27-7-11-5.5-19.5 0-27Z"
        fill="#6D288C"
      />
      <path
        d="M21 20c5.5 4.2 9.5 11.5 9.5 21C22 38.5 18.5 29.5 21 20Z"
        fill="#A855F7"
        fillOpacity="0.78"
      />
      <path
        d="M43 20c-5.5 4.2-9.5 11.5-9.5 21 8.5-2.5 12-11.5 9.5-21Z"
        fill="#A855F7"
        fillOpacity="0.78"
      />
      <path
        d="M12.5 31c6.8 1 13.5 5 18.5 12.5-8.5 1.2-15.5-3.2-18.5-12.5Z"
        fill="#EC4899"
        fillOpacity="0.65"
      />
      <path
        d="M51.5 31c-6.8 1-13.5 5-18.5 12.5 8.5 1.2 15.5-3.2 18.5-12.5Z"
        fill="#EC4899"
        fillOpacity="0.65"
      />
      <circle cx="32" cy="41.5" r="3" fill="#FDF4FF" />
    </svg>
  )
}
