import { useState } from 'react'
import { RefreshCw, User } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { getGuestUserId } from '../lib/guestUser'

interface SettingsScreenProps {
  displayName: string
  onUpdateDisplayName: (name: string) => void
}

export function SettingsScreen({
  displayName,
  onUpdateDisplayName,
}: SettingsScreenProps) {
  const [nameInput, setNameInput] = useState(displayName)
  const [status, setStatus] = useState<string | null>(null)

  const handleSaveName = async (e: React.FormEvent) => {
    e.preventDefault()
    const clean = nameInput.trim() || 'Priya'
    onUpdateDisplayName(clean)

    const { error } = await supabase
      .from('user_profiles')
      .upsert({ id: getGuestUserId(), display_name: clean })

    setStatus(error ? error.message : 'New profile saved to Supabase!')
  }

  const handleNewGuest = () => {
    localStorage.removeItem('sakhichakra_guest_id')
    localStorage.removeItem('sakhichakra_display_name')
    setNameInput('')
    onUpdateDisplayName('Priya')
    setStatus('Switched to a fresh guest session. Enter a new name and save!')
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <section className="card-shadow rounded-[20px] border border-line-soft bg-white p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-card-lavender text-plum-primary">
              <User className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-base font-bold text-plum-dark">
                Profile Preferences
              </h2>
              <p className="text-xs text-muted-plum">
                Personalize your greeting across the dashboard.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleNewGuest}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line-soft px-3 py-1.5 text-xs font-semibold text-plum-dark hover:bg-lavender-bg"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            New Guest
          </button>
        </div>

        <form onSubmit={handleSaveName} className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="Your name"
            className="flex-1 rounded-xl border border-line-soft bg-lavender-bg/50 px-3.5 py-2.5 text-sm text-plum-dark outline-none focus:border-plum-primary"
          />
          <button
            type="submit"
            className="rounded-xl bg-plum-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-plum-hover"
          >
            Save Name
          </button>
        </form>

        {status && (
          <p className="mt-4 rounded-xl bg-card-lavender/60 px-3.5 py-2 text-xs font-medium text-plum-dark">
            {status}
          </p>
        )}
      </section>
    </div>
  )
}
