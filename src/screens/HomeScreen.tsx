import { useEffect, useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Heart,
  Lightbulb,
  PlusCircle,
  Scale,
  Stethoscope,
  Users,
} from 'lucide-react'
import { CycleDonut } from '../components/CycleDonut'
import { LotusIcon } from '../components/LotusIcon'
import { MiraButterflyIcon } from '../components/MiraButterflyIcon'
import { supabase } from '../lib/supabase'
import type { NavRoute } from '../types/nav'

interface HomeScreenProps {
  userId: string
  displayName: string
  onNavigate: (route: NavRoute) => void
  activeCircleName?: string | null
  activeCircleMemberCount?: number
}

interface CycleSnapshot {
  currentDay: number
  cycleLength: number
  nextPeriodIn: number
  nextPeriodDateLabel: string
  totalLogged: number
  hasLiveData: boolean
}

function formatShortDate(daysFromNow: number): string {
  const date = new Date()
  date.setDate(date.getDate() + daysFromNow)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

const DEFAULT_SNAPSHOT: CycleSnapshot = {
  currentDay: 12,
  cycleLength: 28,
  nextPeriodIn: 16,
  nextPeriodDateLabel: formatShortDate(16),
  totalLogged: 0,
  hasLiveData: false,
}

export function HomeScreen({
  userId,
  displayName,
  onNavigate,
  activeCircleName,
  activeCircleMemberCount = 0,
}: HomeScreenProps) {
  const [cycle, setCycle] = useState<CycleSnapshot>(DEFAULT_SNAPSHOT)

  useEffect(() => {
    let active = true

    async function loadDashboardData() {
      const [summaryRes, latestLogRes] = await Promise.all([
        supabase
          .from('cycle_summaries')
          .select('avg_cycle_length_days, total_logged_cycles')
          .eq('user_id', userId)
          .limit(1)
          .maybeSingle(),
        supabase
          .from('cycle_logs')
          .select('start_date')
          .eq('user_id', userId)
          .order('start_date', { ascending: false })
          .limit(1)
          .maybeSingle(),
      ])

      if (!active) return

      if (latestLogRes.data?.start_date) {
        const avgLength = Math.max(
          21,
          Math.round(summaryRes.data?.avg_cycle_length_days ?? 28),
        )
        const start = new Date(`${latestLogRes.data.start_date}T00:00:00`)
        const today = new Date()
        today.setHours(0, 0, 0, 0)
        const diffDays = Math.floor(
          (today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24),
        )
        const currentDay = Math.max(1, (Math.max(diffDays, 0) % avgLength) + 1)
        const nextPeriodIn = Math.max(avgLength - currentDay, 0)

        setCycle({
          currentDay,
          cycleLength: avgLength,
          nextPeriodIn,
          nextPeriodDateLabel: formatShortDate(nextPeriodIn),
          totalLogged: summaryRes.data?.total_logged_cycles ?? 1,
          hasLiveData: true,
        })
      }
    }

    void loadDashboardData()
    return () => {
      active = false
    }
  }, [userId])

  const quickActions: {
    id: NavRoute
    title: string
    description: string
    cta: string
    bg: string
    pillBg: string
    iconColor: string
    icon?: typeof BookOpen
    useButterfly?: boolean
  }[] = [
    {
      id: 'learn',
      title: 'Learn',
      description: 'Understand your body better',
      cta: 'Explore →',
      bg: 'bg-card-pink',
      pillBg: 'bg-card-pink-pill text-[#6D1B4B] hover:bg-[#F5C0DF]',
      iconColor: 'text-[#B82068]',
      icon: BookOpen,
    },
    {
      id: 'track',
      title: 'Track',
      description: 'Monitor your cycle and symptoms',
      cta: 'Track Now →',
      bg: 'bg-card-mint',
      pillBg: 'bg-card-mint-pill text-[#0F5A41] hover:bg-[#B2E6D1]',
      iconColor: 'text-[#158F69]',
      icon: CalendarDays,
    },
    {
      id: 'mira',
      title: 'MIRA',
      description: 'Get answers in simple language',
      cta: 'Chat with MIRA →',
      bg: 'bg-card-lavender',
      pillBg: 'bg-card-lavender-pill text-[#4C1D95] hover:bg-[#CEBFFB]',
      iconColor: 'text-[#6D28D9]',
      useButterfly: true,
    },
    {
      id: 'choose',
      title: 'Choose',
      description: 'Compare menstrual products',
      cta: 'Compare →',
      bg: 'bg-card-peach',
      pillBg: 'bg-card-peach-pill text-[#7C3A0B] hover:bg-[#FBD19E]',
      iconColor: 'text-[#C2621A]',
      icon: Scale,
    },
    {
      id: 'connect',
      title: 'Connect',
      description: 'Find verified doctors',
      cta: 'Find Doctor →',
      bg: 'bg-card-blue',
      pillBg: 'bg-card-blue-pill text-[#0C4A6E] hover:bg-[#B6D9FA]',
      iconColor: 'text-[#1D6FB8]',
      icon: Stethoscope,
    },
  ]

  return (
    <div className="space-y-4">
      {/* 1. Hero Banner matching mockup */}
      <section className="card-shadow relative overflow-visible rounded-[22px] bg-gradient-to-r from-[#FCE6F3] via-[#F7ECFD] to-[#E6D6FC]">
        {/* Decorative botanical leaves along bottom corners */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[22px]"
        >
          <svg
            viewBox="0 0 180 120"
            className="absolute bottom-0 left-[38%] h-24 w-36 opacity-35"
            fill="none"
          >
            <path
              d="M40 120C28 84 18 52 8 28C32 48 48 76 54 120Z"
              fill="#C084FC"
            />
            <path
              d="M68 120C58 92 48 64 56 42C72 64 80 90 80 120Z"
              fill="#A855F7"
            />
          </svg>
          <svg
            viewBox="0 0 160 120"
            className="absolute bottom-0 right-0 h-28 w-40 opacity-45"
            fill="none"
          >
            <path
              d="M90 120C96 80 112 48 136 22C134 60 122 92 106 120Z"
              fill="#A855F7"
            />
            <path
              d="M126 120C134 90 144 68 160 54C158 84 150 104 140 120Z"
              fill="#7E22CE"
            />
            <path
              d="M62 120C64 96 74 78 90 66C86 88 80 106 74 120Z"
              fill="#C084FC"
            />
          </svg>
        </div>

        <div className="relative z-10 grid items-center gap-4 px-6 py-6 sm:px-8 md:grid-cols-[1.2fr_0.85fr_0.75fr] md:py-5 lg:px-10">
          {/* Left copy */}
          <div className="py-1">
            <h2 className="text-[28px] font-extrabold leading-tight tracking-tight text-[#3B0764] sm:text-[34px]">
              Hello, {displayName}! <span aria-hidden="true">👋</span>
            </h2>
            <p className="mt-1 text-lg font-bold text-[#4C1D95] sm:text-[21px]">
              Your health. Our priority.
            </p>
            <p className="mt-2.5 max-w-[340px] text-xs leading-relaxed text-[#4A355B] sm:text-[13.5px]">
              Understand your body, track your cycle, and get trusted guidance —
              at every stage of life.
            </p>

            <button
              type="button"
              onClick={() => onNavigate('learn')}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B2FB5] to-[#6D288C] px-6 py-2.5 text-xs font-bold text-white shadow-md shadow-purple-700/25 transition hover:-translate-y-0.5 hover:from-[#7A26A1] hover:to-[#5C1F78] sm:text-[13px]"
            >
              Explore Your Journey
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Center smiling woman with phone */}
          <div className="relative mx-auto flex w-full max-w-[235px] items-end justify-center md:-mb-5 md:-mt-8 md:max-w-[255px]">
            <img
              src="/images/hero-photo.jpg"
              alt="Smiling young woman holding a smartphone"
              className="h-[220px] w-full rounded-t-[26px] rounded-b-[16px] object-cover object-top mix-blend-multiply md:h-[246px] md:rounded-b-none"
            />
          </div>

          {/* Right tilted script tagline with heart */}
          <div className="hidden flex-col items-center justify-center text-center md:flex">
            <div className="-rotate-6">
              <p className="font-script text-[32px] font-bold leading-[0.95] text-[#5B1D8C] lg:text-[36px]">
                Healthy Women
                <span className="block">Stronger Tomorrow</span>
              </p>
              <svg
                viewBox="0 0 180 28"
                className="mx-auto mt-1 h-6 w-40"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 18C52 10 92 8 134 8"
                  stroke="#6D288C"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M150 11c-2.8-5.2-10-4.2-10 1.4 0 4.5 6.8 8.3 10 11 3.2-2.7 10-6.5 10-11 0-5.6-7.2-6.6-10-1.4Z"
                  stroke="#6D288C"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 5-Column Quick Action Row */}
      <section aria-label="Quick actions">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {quickActions.map(
            ({
              id,
              title,
              description,
              cta,
              bg,
              pillBg,
              iconColor,
              icon: Icon,
              useButterfly,
            }) => (
              <div
                key={id}
                onClick={() => onNavigate(id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onNavigate(id)
                  }
                }}
                className={`card-shadow group flex h-full cursor-pointer flex-col justify-between rounded-[18px] border border-white/80 ${bg} px-4 py-4 text-left transition hover:-translate-y-0.5`}
              >
                <div>
                  {useButterfly ? (
                    <MiraButterflyIcon className="h-9 w-10" />
                  ) : Icon ? (
                    <Icon
                      className={`h-8 w-8 ${iconColor}`}
                      strokeWidth={1.9}
                    />
                  ) : null}
                  <h3 className="mt-2.5 text-[16px] font-extrabold text-[#3B0764]">
                    {title}
                  </h3>
                  <p className="mt-1 text-[12px] leading-snug text-plum-dark/80">
                    {description}
                  </p>
                </div>

                <span
                  className={`mt-4 inline-flex w-fit items-center rounded-full px-3 py-1 text-[11px] font-bold transition ${pillBg}`}
                >
                  {cta}
                </span>
              </div>
            ),
          )}
        </div>
      </section>

      {/* 3. 3-Column Middle Row matching mockup */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-[1.15fr_1.25fr_0.9fr]">
        {/* Card 1: Your Cycle Overview (side-by-side donut + next period card) */}
        <article className="card-shadow flex flex-col justify-between rounded-[20px] border border-line-soft bg-white p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-plum-primary" />
            <h3 className="text-[15px] font-extrabold text-[#3B0764]">
              Your Cycle Overview
            </h3>
          </div>

          <div className="mt-3 flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CycleDonut
              currentDay={cycle.currentDay}
              cycleLength={cycle.cycleLength}
            />

            <div className="flex w-full flex-1 flex-col gap-2.5">
              <div className="rounded-2xl bg-[#FDECF6] px-3.5 py-2.5">
                <p className="text-[11px] font-semibold text-plum-dark/80">
                  Next Period
                </p>
                <p className="text-[17px] font-extrabold leading-tight text-[#3B0764]">
                  in ~{cycle.nextPeriodIn} days
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-muted-plum">
                  ({cycle.nextPeriodDateLabel})
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('track')}
                className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#8B2FB5] to-[#6D288C] px-4 py-2 text-[12px] font-bold text-white shadow-sm transition hover:from-[#7A26A1] hover:to-[#5C1F78]"
              >
                View Details →
              </button>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-3.5 text-[11px] font-medium text-muted-plum">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-pink-500" />
              Period
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-purple-600" />
              Fertile Window
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#D8D3E0]" />
              Other Days
            </span>
            {cycle.hasLiveData && (
              <span className="ml-auto text-[10px] font-semibold text-plum-primary">
                {cycle.totalLogged} logged
              </span>
            )}
          </div>
        </article>

        {/* Card 2: Health Tips for You (side-by-side bowl + tip text) */}
        <article className="card-shadow flex flex-col justify-between rounded-[20px] border border-line-soft bg-white p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4 fill-amber-300 text-amber-500" />
              <h3 className="text-[15px] font-extrabold text-[#3B0764]">
                Health Tips for You
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('learn')}
              className="text-[12px] font-semibold text-plum-dark/80 hover:text-plum-primary hover:underline"
            >
              See All →
            </button>
          </div>

          <div className="my-3 flex flex-col items-center gap-4 sm:flex-row">
            <img
              src="/images/wellness-bowl.jpg"
              alt="Iron-rich wellness bowl with spinach, lentils, chickpeas, and pomegranate"
              className="h-[116px] w-[140px] shrink-0 rounded-[16px] object-cover shadow-xs"
            />
            <div className="flex flex-1 flex-col items-start">
              <h4 className="text-[15px] font-extrabold text-[#3B0764]">
                Eat iron-rich foods
              </h4>
              <p className="mt-1 text-[12px] leading-relaxed text-muted-plum">
                Spinach, lentils and fruits help manage menstrual health.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('learn')}
                className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-card-lavender px-4 py-2 text-[12px] font-bold text-[#4C1D95] transition hover:bg-card-lavender-pill"
              >
                Learn More →
              </button>
            </div>
          </div>

          <div className="h-1" />
        </article>

        {/* Card 3: Sakhi Circle */}
        <article className="card-shadow flex flex-col justify-between rounded-[20px] border border-line-soft bg-white p-4 sm:p-5">
          <div className="flex items-start gap-2">
            <Users className="mt-0.5 h-5 w-5 shrink-0 text-plum-primary" />
            <div>
              <h3 className="text-[15px] font-extrabold leading-tight text-[#3B0764]">
                Sakhi Circle
              </h3>
              <p className="text-[11px] font-medium text-muted-plum">
                {activeCircleName
                  ? `${activeCircleName} · ${activeCircleMemberCount} member${activeCircleMemberCount === 1 ? '' : 's'}`
                  : 'Share, Support, Grow'}
              </p>
            </div>
          </div>

          <div className="my-2 overflow-hidden rounded-[14px]">
            <img
              src="/images/sakhi-circle.jpg"
              alt="Group of smiling women"
              className="h-[108px] w-full object-cover object-top"
            />
          </div>

          <button
            type="button"
            onClick={() => onNavigate('support')}
            className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#8B2FB5] to-[#6D288C] px-4 py-2.5 text-[12px] font-bold text-white shadow-sm transition hover:from-[#7A26A1] hover:to-[#5C1F78]"
          >
            Join Your Circle →
          </button>
        </article>
      </section>

      {/* 4. Urgent Help Footer Banner */}
      <section className="card-shadow flex flex-col items-start justify-between gap-4 rounded-[18px] bg-gradient-to-r from-[#EAE0FA] via-[#EFE7FC] to-[#F7E8F8] px-5 py-3.5 sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-4">
          <LotusIcon className="h-11 w-14 shrink-0" />
          <div>
            <h3 className="text-[14.5px] font-extrabold text-[#3B0764]">
              Need urgent help?
            </h3>
            <p className="text-[12px] leading-snug text-plum-dark/80">
              If you have severe pain, heavy bleeding or other concerning
              symptoms, please consult a doctor immediately.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('connect')}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#6D288C]/40 bg-white/90 px-5 py-2 text-[12px] font-bold text-[#3B0764] shadow-xs transition hover:bg-white"
          >
            <PlusCircle className="h-4 w-4 text-plum-primary" />
            Find a Doctor →
          </button>
          <Heart
            className="hidden h-7 w-7 text-purple-400/70 md:block"
            strokeWidth={1.6}
          />
        </div>
      </section>
    </div>
  )
}
