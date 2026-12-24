import { useEffect, useState } from 'react'
import { Loader2, LogIn, User } from 'lucide-react'
import { supabase } from '../lib/supabase'

interface SettingsScreenProps {
  displayName: string
  onUpdateDisplayName: (name: string) => void
}

export function SettingsScreen({
  displayName,
  onUpdateDisplayName,
}: SettingsScreenProps) {
  const [nameInput, setNameInput] = useState(displayName)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState<string | null>(null)

  useEffect(() => {
    void supabase.auth.getUser().then(({ data }) => {
      setUserEmail(data.user?.email ?? null)
    })
  }, [])

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault()
    const clean = nameInput.trim() || 'Priya'
    onUpdateDisplayName(clean)
    setStatus('Display name updated.')
  }

  const handleSignIn = async () => {
    setBusy(true)
    setStatus(null)
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    setBusy(false)
    if (error) {
      setStatus(error.message)
      return
    }
    setUserEmail(data.user?.email ?? null)
    setStatus('Signed in! Personal cycle logs and MIRA history now sync.')
  }

  const handleSignUp = async () => {
    setBusy(true)
    setStatus(null)
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { display_name: nameInput.trim() || 'Priya' } },
    })
    setBusy(false)
    if (error) {
      setStatus(error.message)
      return
    }
    setUserEmail(data.user?.email ?? null)
    setStatus('Account created! Check your email if confirmation is enabled.')
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    setUserEmail(null)
    setStatus('Signed out.')
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <section className="card-shadow rounded-[20px] border border-line-soft bg-white p-6">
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
      </section>

      <section className="card-shadow rounded-[20px] border border-line-soft bg-white p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-card-pink text-pink-600">
            <LogIn className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-base font-bold text-plum-dark">
              Supabase Account
            </h2>
            <p className="text-xs text-muted-plum">
              Required to save personal <code>cycle_logs</code>,{' '}
              <code>symptom_logs</code>, and <code>chat_messages</code>. Sakhi
              Circles work with or without signing in.
            </p>
          </div>
        </div>

        {userEmail ? (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-lavender-bg p-4">
            <p className="text-sm font-semibold text-plum-dark">
              Signed in as {userEmail}
            </p>
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="rounded-xl border border-line-soft bg-white px-4 py-2 text-xs font-semibold text-plum-dark hover:bg-card-pink/50"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-line-soft bg-lavender-bg/50 px-3.5 py-2.5 text-sm text-plum-dark outline-none focus:border-plum-primary"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password (6+ chars)"
              className="w-full rounded-xl border border-line-soft bg-lavender-bg/50 px-3.5 py-2.5 text-sm text-plum-dark outline-none focus:border-plum-primary"
            />
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                disabled={busy || !email || !password}
                onClick={() => void handleSignIn()}
                className="inline-flex items-center gap-2 rounded-xl bg-plum-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-plum-hover disabled:opacity-60"
              >
                {busy && <Loader2 className="h-4 w-4 animate-spin" />}
                Sign In
              </button>
              <button
                type="button"
                disabled={busy || !email || !password}
                onClick={() => void handleSignUp()}
                className="rounded-xl border border-plum-primary px-5 py-2.5 text-sm font-semibold text-plum-primary hover:bg-card-lavender disabled:opacity-60"
              >
                Create Account
              </button>
            </div>
          </div>
        )}

        {status && (
          <p className="mt-4 rounded-xl bg-card-lavender/60 px-3.5 py-2 text-xs font-medium text-plum-dark">
            {status}
          </p>
        )}
      </section>
    </div>
  )
}
