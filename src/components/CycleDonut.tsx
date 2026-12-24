interface CycleDonutProps {
  currentDay: number
  cycleLength: number
  periodDays?: number
  fertileStart?: number
  fertileEnd?: number
}

export function CycleDonut({
  currentDay,
  cycleLength,
  periodDays = 5,
  fertileStart = 11,
  fertileEnd = 16,
}: CycleDonutProps) {
  const safeLength = Math.max(cycleLength, 1)
  const clampedDay = Math.min(Math.max(currentDay, 1), safeLength)
  const radius = 50
  const strokeWidth = 11
  const circumference = 2 * Math.PI * radius

  const toLen = (days: number) => (Math.max(days, 0) / safeLength) * circumference

  const periodLen = toLen(periodDays)
  const fertileOffset = toLen(fertileStart - 1)
  const fertileLen = toLen(fertileEnd - fertileStart + 1)

  return (
    <div className="relative flex h-[132px] w-[132px] shrink-0 items-center justify-center">
      <svg
        viewBox="0 0 128 128"
        className="h-full w-full"
        role="img"
        aria-label={`Cycle day ${clampedDay} of ${safeLength}`}
      >
        <defs>
          <linearGradient id="periodGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EC4899" />
            <stop offset="100%" stopColor="#F472B6" />
          </linearGradient>
          <linearGradient id="fertileGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C084FC" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
        </defs>

        <g transform="rotate(-90 64 64)">
          {/* Other Days track */}
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="none"
            stroke="#E5E0EE"
            strokeWidth={strokeWidth}
          />

          {/* Fertile Window arc (purple in mockup) */}
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="none"
            stroke="url(#fertileGrad)"
            strokeWidth={strokeWidth}
            strokeDasharray={`${fertileLen} ${circumference}`}
            strokeDashoffset={-fertileOffset}
            strokeLinecap="round"
          />

          {/* Period arc (pink-magenta in mockup) */}
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="none"
            stroke="url(#periodGrad)"
            strokeWidth={strokeWidth}
            strokeDasharray={`${periodLen + toLen(6)} ${circumference}`}
            strokeDashoffset={0}
            strokeLinecap="round"
          />
        </g>

        {/* Small pink droplet icon at top inside ring */}
        <path
          d="M64 25c-2.6 3.7-4.5 6.4-4.5 8.6a4.5 4.5 0 0 0 9 0c0-2.2-1.9-4.9-4.5-8.6Z"
          fill="#EC4899"
        />
      </svg>

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-2 text-center">
        <span className="text-[11px] font-medium text-muted-plum">Day</span>
        <span className="text-[28px] font-extrabold leading-none text-plum-dark">
          {clampedDay}
        </span>
        <span className="mt-0.5 text-[11px] font-semibold text-plum-dark/80">
          of {safeLength}
        </span>
      </div>
    </div>
  )
}
