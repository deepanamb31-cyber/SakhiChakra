import { useState } from 'react'
import { ArrowRight, Check, Loader2, LogOut } from 'lucide-react'
import { LotusIcon } from './LotusIcon'
import {
  formatIndianPhone,
  LIFE_STAGE_OPTIONS,
  type LifeStage,
} from '../lib/lifeStages'
import { supabase } from '../lib/supabase'

interface WelcomeProfileCardProps {
  userId: string
  email?: string | null
  phone?: string | null
  initialName?: string
  initialLifeStage?: LifeStage | null
  onComplete: (name: string, lifeStage: LifeStage) => void
  onSignOut: () => void
}

export function WelcomeProfileCard({
  userId,
  email,
  phone,
  initialName = '',
  initialLifeStage = null,
  onComplete,
  onSignOut,
}: WelcomeProfileCardProps) {
  const [name, setName] = useState(initialName)
  const [lifeStage, setLifeStage] = useState<LifeStage | null>(initialLifeStage)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const cleanName = name.trim()
    if (!cleanName) {
      setError('Please tell us what we should call you.')
      return
    }
    if (!lifeStage) {
      setError('Please select your current life stage to personalize your experience.')
      return
    }

    setSaving(true)
    setError(null)

    const { error: upsertError } = await supabase
      .from('user_profiles')
      .upsert(
        {
          id: userId,
          display_name: cleanName,
          life_stage: lifeStage,
        },
        { onConflict: 'id' },
      )

    setSaving(false)

    if (upsertError) {
      setError(upsertError.message)
      return
    }

    onComplete(cleanName, lifeStage)
  }

  return (
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-gradient-to-br from-[#FCE6F3] via-[#F7ECFD] to-[#E6D6FC] px-4 py-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-pink-200/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-purple-300/35 blur-3xl"
      />

      <main className="card-shadow relative z-10 w-full max-w-[540px] rounded-[28px] border border-white/80 bg-white/95 p-6 backdrop-blur-md sm:p-8">
        <div className="flex flex-col items-center text-center">
          <LotusIcon className="h-11 w-14" />
          <span className="mt-2 rounded-full bg-card-lavender px-3 py-0.5 text-[11px] font-bold text-plum-primary">
            Quick Welcome
          </span>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[#3B0764]">
            Welcome to Sakhi Chakra 💜
          </h1>
          <p className="mt-1 max-w-md text-xs leading-relaxed text-muted-plum sm:text-sm">
            Share your name and current life stage so we can tailor your
            dashboard, insights, and MIRA guidance.
          </p>
          {(email || phone) && (
            <p className="mt-1.5 text-[11px] font-medium text-muted-plum">
              Signed in as {email || formatIndianPhone(phone)}
            </p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          {/* Name input */}
          <div>
            <label
              htmlFor="welcome-name"
              className="mb-1.5 block text-xs font-bold text-plum-dark"
            >
              Your Name *
            </label>
            <input
              id="welcome-name"
              type="text"
              autoFocus
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                setError(null)
              }}
              placeholder="e.g., Priya"
              className="h-12 w-full rounded-2xl border border-line-soft bg-lavender-bg/50 px-4 text-sm font-semibold text-plum-dark placeholder:font-normal placeholder:text-muted-plum/60 outline-none transition focus:border-plum-primary focus:bg-white focus:ring-2 focus:ring-plum-primary/20"
            />
          </div>

          {/* Life Stage selector */}
          <div>
            <span className="mb-2 block text-xs font-bold text-plum-dark">
              Life Stage *
            </span>
            <div
              role="radiogroup"
              aria-label="Select your life stage"
              className="grid gap-2.5 sm:grid-cols-2"
            >
              {LIFE_STAGE_OPTIONS.map((option, idx) => {
                const isSelected = lifeStage === option.value
                const isLast = idx === LIFE_STAGE_OPTIONS.length - 1
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => {
                      setLifeStage(option.value)
                      setError(null)
                    }}
                    className={`flex items-start gap-2.5 rounded-2xl border px-3.5 py-3 text-left transition ${
                      isLast ? 'sm:col-span-2' : ''
                    } ${
                      isSelected
                        ? option.selectedClass
                        : `${option.cardClass} hover:border-plum-primary/50`
                    }`}
                  >
                    <span aria-hidden="true" className="text-lg leading-none">
                      {option.emoji}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2 text-xs font-extrabold sm:text-[13px]">
                        <span>{option.label}</span>
                        {isSelected && (
                          <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-plum-primary text-white">
                            <Check className="h-3 w-3" strokeWidth={3} />
                          </span>
                        )}
                      </span>
                      <span className="mt-0.5 block text-[11px] font-medium leading-snug opacity-80">
                        {option.description}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-2xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={saving || !name.trim() || !lifeStage}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#8B2FB5] to-[#6D288C] text-sm font-bold text-white shadow-md shadow-purple-700/20 transition hover:from-[#7A26A1] hover:to-[#5C1F78] disabled:cursor-not-allowed disabled:opacity-55"
          >
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Saving profile...
              </>
            ) : (
              <>
                Continue to Sakhi Chakra
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-5 text-center">
          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-plum hover:text-rose-700"
          >
            <LogOut className="h-3.5 w-3.5" />
            Use a different account
          </button>
        </div>
      </main>
    </div>
  )
}
