import { useEffect, useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  CalendarHeart,
  Plus,
  Scale,
  Sparkles,
  Stethoscope,
  Users,
} from 'lucide-react'
import { CycleDonut } from '../components/CycleDonut'
import { LotusIcon } from '../components/LotusIcon'
import { supabase } from '../lib/supabase'
import type { NavRoute } from '../types/nav'

interface HomeScreenProps {
  displayName: string
  onNavigate: (route: NavRoute) => void
  activeCircleName?: string | null
  activeCircleMemberCount?: number
}

interface CycleSnapshot {
  currentDay: number
  cycleLength: number
  nextPeriodIn: number
  totalLogged: number
  hasLiveData: boolean
}

const DEFAULT_SNAPSHOT: CycleSnapshot = {
  currentDay: 12,
  cycleLength: 28,
  nextPeriodIn: 16,
  totalLogged: 0,
  hasLiveData: false,
}

export function HomeScreen({
  displayName,
  onNavigate,
  activeCircleName,
  activeCircleMemberCount = 0,
}: HomeScreenProps) {
  const [cycle, setCycle] = useState<CycleSnapshot>(DEFAULT_SNAPSHOT)
  const [counts, setCounts] = useState<{
    products: number | null
    doctors: number | null
    messages: number | null
  }>({ products: null, doctors: null, messages: null })

  useEffect(() => {
    let active = true

    async function loadDashboardData() {
      const [
        summaryRes,
        latestLogRes,
        productsRes,
        doctorsRes,
        messagesRes,
      ] = await Promise.all([
        supabase
          .from('cycle_summaries')
          .select('avg_cycle_length_days, total_logged_cycles')
          .limit(1)
          .maybeSingle(),
        supabase
          .from('cycle_logs')
          .select('start_date')
          .order('start_date', { ascending: false })
          .limit(1)
          .maybeSingle(),
        supabase
          .from('menstrual_products')
          .select('id', { count: 'exact', head: true }),
        supabase.from('doctors').select('id', { count: 'exact', head: true }),
        supabase
          .from('chat_messages')
          .select('id', { count: 'exact', head: true }),
      ])

      if (!active) return

      setCounts({
        products: productsRes.count ?? null,
        doctors: doctorsRes.count ?? null,
        messages: messagesRes.count ?? null,
      })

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
          totalLogged: summaryRes.data?.total_logged_cycles ?? 1,
          hasLiveData: true,
        })
      }
    }

    void loadDashboardData()
    return () => {
      active = false
    }
  }, [])

  const quickActions: {
    id: NavRoute
    title: string
    description: string
    cta: string
    bg: string
    iconBg: string
    iconColor: string
    badge?: string
    icon: typeof BookOpen
  }[] = [
    {
      id: 'learn',
      title: 'Learn',
      description: 'Understand your body better',
      cta: 'Explore →',
      bg: 'bg-card-pink',
      iconBg: 'bg-white/80',
      iconColor: 'text-pink-600',
      icon: BookOpen,
    },
    {
      id: 'track',
      title: 'Track',
      description: 'Monitor your cycle and symptoms',
      cta: 'Track Now →',
      bg: 'bg-card-mint',
      iconBg: 'bg-white/80',
      iconColor: 'text-emerald-600',
      badge: cycle.hasLiveData ? `${cycle.totalLogged} logged` : undefined,
      icon: CalendarHeart,
    },
    {
      id: 'mira',
      title: 'MIRA',
      description:
        'Your AI health companion — Get answers in simple language',
      cta: 'Chat with MIRA →',
      bg: 'bg-card-lavender',
      iconBg: 'bg-white/85',
      iconColor: 'text-plum-primary',
      badge:
        counts.messages && counts.messages > 0
          ? `${counts.messages} msgs`
          : undefined,
      icon: Sparkles,
    },
    {
      id: 'choose',
      title: 'Choose',
      description: 'Compare menstrual products',
      cta: 'Compare →',
      bg: 'bg-card-peach',
      iconBg: 'bg-white/80',
      iconColor: 'text-orange-600',
      badge:
        counts.products && counts.products > 0
          ? `${counts.products} items`
          : undefined,
      icon: Scale,
    },
    {
      id: 'connect',
      title: 'Connect',
      description: 'Find verified doctors',
      cta: 'Find Doctor →',
      bg: 'bg-card-blue',
      iconBg: 'bg-white/80',
      iconColor: 'text-sky-600',
      badge:
        counts.doctors && counts.doctors > 0
          ? `${counts.doctors} doctors`
          : undefined,
      icon: Stethoscope,
    },
  ]

  return (
    <div className="space-y-6">
      {/* 1. Hero Banner */}
      <section className="card-shadow relative overflow-hidden rounded-[22px] border border-white/80 bg-gradient-to-r from-[#FDE7F3] via-[#F6ECFD] to-[#E9DFFE] p-6 sm:p-8">
        <div className="relative z-10 grid items-center gap-6 md:grid-cols-[1.2fr_0.9fr]">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-plum-primary shadow-xs">
              <Sparkles className="h-3.5 w-3.5" />
              Welcome back
            </span>

            <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-plum-dark sm:text-3xl lg:text-[34px]">
              Hello, {displayName}! <span aria-hidden="true">👋</span>
              <span className="mt-1 block text-plum-primary">
                Your health. Our priority.
              </span>
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-plum sm:text-[15px]">
              Learn about your cycle, track symptoms with confidence, chat with{' '}
              <strong className="font-semibold text-plum-dark">MIRA</strong>,
              compare products, and lean on your supportive Sakhi Circle.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('learn')}
                className="inline-flex items-center gap-2 rounded-2xl bg-plum-primary px-5 py-3 text-sm font-semibold text-white shadow-md shadow-plum-primary/25 transition hover:-translate-y-0.5 hover:bg-plum-hover"
              >
                Explore Your Journey
                <ArrowRight className="h-4 w-4" />
              </button>

              <span className="font-script text-xl font-bold text-plum-primary/90 sm:text-2xl">
                Healthy Women Stronger Tomorrow <span aria-hidden="true">💜</span>
              </span>
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-[300px] items-end justify-center md:max-w-[320px]">
            <img
              src="/images/hero-woman.jpg"
              alt="Smiling woman holding a phone"
              className="aspect-square w-full rounded-[20px] object-cover object-top shadow-sm ring-4 ring-white/60"
            />
          </div>
        </div>
      </section>

      {/* 2. 5-Column Quick Action Row */}
      <section aria-label="Quick actions">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {quickActions.map(
            ({
              id,
              title,
              description,
              cta,
              bg,
              iconBg,
              iconColor,
              badge,
              icon: Icon,
            }) => (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                className={`card-shadow group flex h-full flex-col justify-between rounded-[18px] ${bg} border border-white/70 p-4 text-left transition hover:-translate-y-0.5`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${iconBg} ${iconColor} shadow-xs`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    {badge && (
                      <span className="rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-bold text-plum-dark/80">
                        {badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3.5 text-base font-bold text-plum-dark">
                    {title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-plum-dark/70">
                    {description}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center text-xs font-bold text-plum-primary transition group-hover:translate-x-0.5">
                  {cta}
                </span>
              </button>
            ),
          )}
        </div>
      </section>

      {/* 3. 3-Column Middle Row */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Card A: Your Cycle Overview */}
        <article className="card-shadow flex flex-col justify-between rounded-[20px] border border-line-soft bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-plum-dark">
                Your Cycle Overview
              </h3>
              <p className="text-xs text-muted-plum">
                {cycle.hasLiveData
                  ? `${cycle.totalLogged} cycle${cycle.totalLogged === 1 ? '' : 's'} logged in Supabase`
                  : 'Sample preview — start logging anytime'}
              </p>
            </div>
            <span className="rounded-full bg-card-lavender px-2.5 py-1 text-[11px] font-semibold text-plum-primary">
              Cycle
            </span>
          </div>

          <div className="my-5">
            <CycleDonut
              currentDay={cycle.currentDay}
              cycleLength={cycle.cycleLength}
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] font-medium text-muted-plum">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-pink-500" />
              Period
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              Fertile Window
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-card-lavender" />
              Other Days
            </span>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-2xl bg-lavender-bg px-4 py-3">
            <div>
              <p className="text-[11px] font-medium text-muted-plum">
                Next Period
              </p>
              <p className="text-sm font-bold text-plum-dark">
                in ~{cycle.nextPeriodIn} days
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('track')}
              className="text-xs font-bold text-plum-primary hover:underline"
            >
              View Details →
            </button>
          </div>
        </article>

        {/* Card B: Health Tips for You */}
        <article className="card-shadow flex flex-col justify-between rounded-[20px] border border-line-soft bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-bold text-plum-dark">
              Health Tips for You
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('learn')}
              className="text-xs font-bold text-plum-primary hover:underline"
            >
              See All →
            </button>
          </div>

          <div className="my-4 overflow-hidden rounded-[16px] bg-[#FFF7EE]">
            <img
              src="/images/wellness-bowl.jpg"
              alt="Iron-rich wellness bowl with spinach, lentils, chickpeas, and pomegranate"
              className="h-44 w-full object-cover"
            />
          </div>

          <div>
            <span className="inline-block rounded-full bg-card-peach px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-orange-700">
              Nutrition
            </span>
            <h4 className="mt-2 text-base font-bold text-plum-dark">
              Eat iron-rich foods
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-muted-plum">
              Spinach, lentils and fruits help manage menstrual health and keep
              your energy steady throughout your cycle.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('learn')}
            className="mt-4 inline-flex w-fit items-center gap-1.5 text-xs font-bold text-plum-primary hover:underline"
          >
            Learn More →
          </button>
        </article>

        {/* Card C: Sakhi Circle */}
        <article className="card-shadow flex flex-col justify-between rounded-[20px] border border-line-soft bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-plum-dark">
                Sakhi Circle
              </h3>
              <p className="text-xs text-muted-plum">Share, Support, Grow</p>
            </div>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-card-lavender text-plum-primary">
              <Users className="h-4 w-4" />
            </span>
          </div>

          <div className="my-4 overflow-hidden rounded-[16px] bg-[#F6F1FC]">
            <img
              src="/images/sakhi-circle.jpg"
              alt="Supportive circle of smiling women"
              className="h-44 w-full object-cover object-top"
            />
          </div>

          <div className="space-y-3">
            <p className="text-xs leading-relaxed text-muted-plum">
              {activeCircleName ? (
                <>
                  Active circle:{' '}
                  <strong className="font-semibold text-plum-dark">
                    {activeCircleName}
                  </strong>{' '}
                  ({activeCircleMemberCount}{' '}
                  {activeCircleMemberCount === 1 ? 'member' : 'members'}).
                </>
              ) : (
                'Create or join a private support circle with friends and share one simple invite link.'
              )}
            </p>

            <button
              type="button"
              onClick={() => onNavigate('support')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-plum-primary px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-plum-primary/25 transition hover:bg-plum-hover"
            >
              Join Your Circle
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </article>
      </section>

      {/* 4. Urgent Help Footer Banner */}
      <section className="card-shadow flex flex-col items-start justify-between gap-4 rounded-[20px] border border-plum-primary/15 bg-gradient-to-r from-[#EDE9FE] via-[#F3E8FF] to-[#FCE7F3] p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="flex items-start gap-3.5 sm:items-center">
          <LotusIcon className="h-12 w-12 shrink-0" />
          <div>
            <h3 className="text-sm font-bold text-plum-dark sm:text-base">
              Experiencing severe pain or urgent symptoms?
            </h3>
            <p className="mt-0.5 text-xs leading-relaxed text-muted-plum sm:text-sm">
              If you have very heavy bleeding, fainting, high fever, or sudden
              severe pelvic pain, please consult a qualified doctor right away.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('connect')}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-2xl bg-plum-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-plum-hover"
        >
          <Plus className="h-4 w-4" />
          Find a Doctor →
        </button>
      </section>
    </div>
  )
}
