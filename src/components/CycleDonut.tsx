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
  const radius = 56
  const strokeWidth = 14
  const circumference = 2 * Math.PI * radius

  const toLen = (days: number) => (Math.max(days, 0) / safeLength) * circumference

  const periodLen = toLen(periodDays)
  const fertileOffset = toLen(fertileStart - 1)
  const fertileLen = toLen(fertileEnd - fertileStart + 1)

  // Marker dot angle for currentDay (starts at 12 o'clock)
  const progressAngle = ((clampedDay - 0.5) / safeLength) * 2 * Math.PI - Math.PI / 2
  const markerX = 72 + radius * Math.cos(progressAngle)
  const markerY = 72 + radius * Math.sin(progressAngle)

  return (
    <div className="relative mx-auto flex h-40 w-40 items-center justify-center">
      <svg
        viewBox="0 0 144 144"
        className="h-full w-full"
        role="img"
        aria-label={`Cycle day ${clampedDay} of ${safeLength}`}
      >
        <g transform="rotate(-90 72 72)">
          {/* Other Days base track */}
          <circle
            cx="72"
            cy="72"
            r={radius}
            fill="none"
            stroke="#EDE9FE"
            strokeWidth={strokeWidth}
          />

          {/* Period segment */}
          <circle
            cx="72"
            cy="72"
            r={radius}
            fill="none"
            stroke="#EC4899"
            strokeWidth={strokeWidth}
            strokeDasharray={`${periodLen} ${circumference}`}
            strokeDashoffset={0}
            strokeLinecap="round"
          />

          {/* Fertile Window segment */}
          <circle
            cx="72"
            cy="72"
            r={radius}
            fill="none"
            stroke="#34D399"
            strokeWidth={strokeWidth}
            strokeDasharray={`${fertileLen} ${circumference}`}
            strokeDashoffset={-fertileOffset}
            strokeLinecap="round"
          />
        </g>

        {/* Current day indicator dot */}
        <circle
          cx={markerX}
          cy={markerY}
          r="7"
          fill="#6D288C"
          stroke="#FFFFFF"
          strokeWidth="3"
        />
      </svg>

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-plum">
          Day
        </span>
        <span className="text-3xl font-extrabold leading-none text-plum-dark">
          {clampedDay}
        </span>
        <span className="mt-1 text-xs font-medium text-muted-plum">
          of {safeLength}
        </span>
      </div>
    </div>
  )
}
