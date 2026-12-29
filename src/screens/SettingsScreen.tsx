import { useState } from 'react'
import { Loader2, LogOut, Mail, ShieldCheck, User } from 'lucide-react'
import {
  formatIndianPhone,
  LIFE_STAGE_OPTIONS,
  type LifeStage,
} from '../lib/lifeStages'
import { supabase } from '../lib/supabase'

interface SettingsScreenProps {
  userId: string
  email?: string | null
  phone?: string | null
  displayName: string
  lifeStage: LifeStage | null
  onUpdateDisplayName: (name: string) => void
  onUpdateLifeStage: (stage: LifeStage) => void
  onSignOut: () => Promise<void> | void
}

export function SettingsScreen({
  userId,
  email,
  phone,
  displayName,
  lifeStage,
  onUpdateDisplayName,
  onUpdateLifeStage,
  onSignOut,
}: SettingsScreenProps) {
  const [nameInput, setNameInput] = useState(displayName)
  const [stageInput, setStageInput] = useState<LifeStage>(
    lifeStage ?? 'Menstruating',
  )
  const [saving, setSaving] = useState(false)
  const [signingOut, setSigningOut] = useState(false)
  const [status, setStatus] = useState<{
    type: 'success' | 'error'
    message: string
  } | null>(null)

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    const clean = nameInput.trim()
    if (!clean) {
      setStatus({ type: 'error', message: 'Please enter a valid display name.' })
      return
    }

    setSaving(true)
    setStatus(null)

    const { error } = await supabase
      .from('user_profiles')
      .upsert(
        {
          id: userId,
          display_name: clean,
          life_stage: stageInput,
        },
        { onConflict: 'id' },
      )

    setSaving(false)

    if (error) {
      setStatus({ type: 'error', message: error.message })
      return
    }

    onUpdateDisplayName(clean)
    onUpdateLifeStage(stageInput)
    setStatus({
      type: 'success',
      message: 'Profile saved to your Sakhi Chakra account!',
    })
  }

  const handleSignOutClick = async () => {
    setSigningOut(true)
    await onSignOut()
    setSigningOut(false)
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      {/* Profile Preferences */}
      <section className="card-shadow rounded-[22px] border border-line-soft bg-white p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-card-lavender text-plum-primary">
            <User className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-base font-extrabold text-[#3B0764]">
              Profile Preferences
            </h2>
            <p className="text-xs text-muted-plum">
              Update your name and current life stage across Sakhi Chakra.
            </p>
          </div>
        </div>

        <form onSubmit={handleSaveProfile} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="settings-name"
              className="mb-1.5 block text-xs font-bold text-plum-dark"
            >
              Display Name
            </label>
            <input
              id="settings-name"
              type="text"
              required
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-xl border border-line-soft bg-lavender-bg/50 px-3.5 py-2.5 text-sm font-medium text-plum-dark outline-none focus:border-plum-primary focus:bg-white focus:ring-2 focus:ring-plum-primary/15"
            />
          </div>

          <div>
            <label
              htmlFor="settings-life-stage"
              className="mb-1.5 block text-xs font-bold text-plum-dark"
            >
              Life Stage
            </label>
            <select
              id="settings-life-stage"
              value={stageInput}
              onChange={(e) => setStageInput(e.target.value as LifeStage)}
              className="w-full rounded-xl border border-line-soft bg-lavender-bg/50 px-3.5 py-2.5 text-sm font-medium text-plum-dark outline-none focus:border-plum-primary focus:bg-white focus:ring-2 focus:ring-plum-primary/15"
            >
              {LIFE_STAGE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.emoji} {option.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-plum-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-plum-hover disabled:opacity-60"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            Save Profile
          </button>
        </form>

        {status && (
          <p
            role="status"
            className={`mt-4 rounded-xl px-3.5 py-2.5 text-xs font-medium ${
              status.type === 'error'
                ? 'border border-rose-200 bg-rose-50 text-rose-700'
                : 'bg-card-lavender/70 text-plum-dark'
            }`}
          >
            {status.message}
          </p>
        )}
      </section>

      {/* Account & Sign Out */}
      <section className="card-shadow rounded-[22px] border border-line-soft bg-white p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-card-mint text-emerald-700">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-base font-extrabold text-[#3B0764]">
                Account
              </h2>
              <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-medium text-muted-plum">
                <Mail className="h-3.5 w-3.5 text-plum-primary" />
                {email || (phone ? formatIndianPhone(phone) : 'Signed in via Firebase Auth')}
              </p>
              <p className="mt-1 text-[11px] text-muted-plum">
                Your cycle logs, symptoms, and chats are protected by Firebase
                Auth and Supabase row-level security.
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={signingOut}
            onClick={() => void handleSignOutClick()}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-bold text-rose-700 transition hover:bg-rose-100 disabled:opacity-60"
          >
            {signingOut ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <LogOut className="h-4 w-4" />
            )}
            Sign Out
          </button>
        </div>
      </section>
    </div>
  )
}
