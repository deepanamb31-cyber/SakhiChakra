import { useCallback, useEffect, useState } from 'react'
import {
  Check,
  Copy,
  Link2,
  Loader2,
  Plus,
  Trash2,
  UserPlus,
  Users,
} from 'lucide-react'
import { supabase } from '../lib/supabase'
import type { Tables } from '../types/database.types'

type SakhiCircle = Tables<'sakhi_circles'>
type SakhiCircleMember = Tables<'sakhi_circle_members'>

interface SakhiCircleScreenProps {
  defaultMemberName: string
  activeCircleId: string | null
  onSelectCircle: (circle: SakhiCircle | null, memberCount: number) => void
}

export function SakhiCircleScreen({
  defaultMemberName,
  activeCircleId,
  onSelectCircle,
}: SakhiCircleScreenProps) {
  const [circles, setCircles] = useState<SakhiCircle[]>([])
  const [activeCircle, setActiveCircle] = useState<SakhiCircle | null>(null)
  const [members, setMembers] = useState<SakhiCircleMember[]>([])
  const [loading, setLoading] = useState(true)
  const [loadingMembers, setLoadingMembers] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Create circle form
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newName, setNewName] = useState('')
  const [newDescription, setNewDescription] = useState('')
  const [creatorName, setCreatorName] = useState(defaultMemberName)
  const [creating, setCreating] = useState(false)

  // Add/join member form
  const [memberName, setMemberName] = useState('')
  const [memberRole, setMemberRole] = useState('member')
  const [addingMember, setAddingMember] = useState(false)

  // Share link state
  const [copied, setCopied] = useState(false)

  const loadMembers = useCallback(
    async (circle: SakhiCircle) => {
      setLoadingMembers(true)
      const { data, error: memErr } = await supabase
        .from('sakhi_circle_members')
        .select('*')
        .eq('circle_id', circle.id)
        .order('joined_at', { ascending: true })

      setLoadingMembers(false)

      if (memErr) {
        setError(memErr.message)
        return
      }

      const list = data ?? []
      setMembers(list)
      onSelectCircle(circle, list.length)
    },
    [onSelectCircle],
  )

  useEffect(() => {
    let mounted = true
    const preferredId = activeCircleId

    async function initialize() {
      const { data, error: listErr } = await supabase
        .from('sakhi_circles')
        .select('*')
        .order('created_at', { ascending: false })

      if (!mounted) return

      if (listErr) {
        setError(listErr.message)
        setLoading(false)
        return
      }

      const allCircles = data ?? []
      let selected = preferredId
        ? allCircles.find((c) => c.id === preferredId) ?? null
        : null

      if (!selected && preferredId) {
        const { data: single } = await supabase
          .from('sakhi_circles')
          .select('*')
          .eq('id', preferredId)
          .maybeSingle()
        if (!mounted) return
        if (single) {
          selected = single
          allCircles.unshift(single)
        }
      }

      if (!selected && allCircles.length > 0) {
        selected = allCircles[0]
      }

      setCircles(allCircles)
      setActiveCircle(selected)

      if (selected) {
        const { data: memData } = await supabase
          .from('sakhi_circle_members')
          .select('*')
          .eq('circle_id', selected.id)
          .order('joined_at', { ascending: true })
        if (!mounted) return
        const memList = memData ?? []
        setMembers(memList)
        onSelectCircle(selected, memList.length)
      } else {
        setMembers([])
        onSelectCircle(null, 0)
      }

      setLoading(false)
    }

    void initialize()
    return () => {
      mounted = false
    }
    // Load initial circle state once on mount (URL param read in App.tsx)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleOpenCircle = async (circle: SakhiCircle) => {
    setActiveCircle(circle)
    setError(null)
    await loadMembers(circle)
  }

  const handleCreateCircle = async (e: React.FormEvent) => {
    e.preventDefault()
    const trimmedName = newName.trim()
    if (!trimmedName) return

    setCreating(true)
    setError(null)

    const { data: authData } = await supabase.auth.getUser()

    const { data: circle, error: insertErr } = await supabase
      .from('sakhi_circles')
      .insert({
        name: trimmedName,
        description: newDescription.trim() || null,
        created_by: authData.user?.id ?? null,
      })
      .select('*')
      .single()

    if (insertErr || !circle) {
      setCreating(false)
      setError(insertErr?.message ?? 'Could not create circle.')
      return
    }

    const firstMemberName = creatorName.trim() || defaultMemberName || 'Priya'
    const { data: firstMember, error: memErr } = await supabase
      .from('sakhi_circle_members')
      .insert({
        circle_id: circle.id,
        user_id: authData.user?.id ?? null,
        member_name: firstMemberName,
        role: 'admin',
      })
      .select('*')
      .single()

    setCreating(false)

    if (memErr) {
      setError(memErr.message)
    }

    setCircles((prev) => [circle, ...prev])
    setActiveCircle(circle)
    const initialMembers = firstMember ? [firstMember] : []
    setMembers(initialMembers)
    onSelectCircle(circle, initialMembers.length)

    setNewName('')
    setNewDescription('')
    setShowCreateForm(false)
  }

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!activeCircle) return
    const trimmed = memberName.trim()
    if (!trimmed) return

    setAddingMember(true)
    setError(null)

    const { data: authData } = await supabase.auth.getUser()

    const { data: inserted, error: memErr } = await supabase
      .from('sakhi_circle_members')
      .insert({
        circle_id: activeCircle.id,
        user_id: authData.user?.id ?? null,
        member_name: trimmed,
        role: memberRole,
      })
      .select('*')
      .single()

    setAddingMember(false)

    if (memErr || !inserted) {
      setError(memErr?.message ?? 'Could not add member.')
      return
    }

    setMembers((prev) => {
      const updated = [...prev, inserted]
      onSelectCircle(activeCircle, updated.length)
      return updated
    })
    setMemberName('')
    setMemberRole('member')
  }

  const handleRemoveMember = async (memberId: string) => {
    if (!activeCircle) return
    const { error: delErr } = await supabase
      .from('sakhi_circle_members')
      .delete()
      .eq('id', memberId)

    if (delErr) {
      setError(delErr.message)
      return
    }

    setMembers((prev) => {
      const updated = prev.filter((m) => m.id !== memberId)
      onSelectCircle(activeCircle, updated.length)
      return updated
    })
  }

  const shareUrl = activeCircle
    ? `${window.location.origin}/?group=${activeCircle.id}`
    : ''

  const handleCopyLink = async () => {
    if (!shareUrl) return
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
    } catch {
      const input = document.createElement('input')
      input.value = shareUrl
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
      setCopied(true)
    }
    window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-6">
      {/* Header banner */}
      <section className="card-shadow flex flex-col gap-5 rounded-[22px] border border-white/80 bg-gradient-to-r from-[#EDE9FE] via-[#F7F3FC] to-[#FCE7F3] p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <img
            src="/images/sakhi-circle.jpg"
            alt="Sakhi Circle illustration"
            className="hidden h-20 w-20 rounded-2xl object-cover object-top ring-2 ring-white/80 sm:block"
          />
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-bold text-plum-primary">
              <Users className="h-3.5 w-3.5" />
              Sakhi Circle
            </span>
            <h2 className="mt-2 text-xl font-extrabold text-plum-dark sm:text-2xl">
              Share, Support, Grow
            </h2>
            <p className="mt-1 max-w-lg text-xs text-muted-plum sm:text-sm">
              Every circle and member saves directly to Supabase. Share the
              group link so anyone opens the exact same circle—even after a
              page refresh.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowCreateForm((prev) => !prev)}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-plum-primary px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-plum-primary/25 transition hover:bg-plum-hover"
        >
          <Plus className="h-4 w-4" />
          New Circle
        </button>
      </section>

      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
          {error}
        </div>
      )}

      {/* Create circle form */}
      {(showCreateForm || (!loading && circles.length === 0)) && (
        <form
          onSubmit={handleCreateCircle}
          className="card-shadow space-y-4 rounded-[20px] border border-line-soft bg-white p-5 sm:p-6"
        >
          <div>
            <h3 className="text-base font-bold text-plum-dark">
              Create a Sakhi Circle
            </h3>
            <p className="text-xs text-muted-plum">
              Give your support group a welcoming name and we&apos;ll generate a
              shareable invite link right away.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="circle-name"
                className="mb-1.5 block text-xs font-semibold text-plum-dark"
              >
                Circle Name *
              </label>
              <input
                id="circle-name"
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g., Sunday Wellness Sisters"
                className="w-full rounded-xl border border-line-soft bg-lavender-bg/50 px-3.5 py-2.5 text-sm text-plum-dark outline-none focus:border-plum-primary focus:ring-2 focus:ring-plum-primary/15"
              />
            </div>

            <div>
              <label
                htmlFor="circle-creator"
                className="mb-1.5 block text-xs font-semibold text-plum-dark"
              >
                Your Name (Admin)
              </label>
              <input
                id="circle-creator"
                type="text"
                value={creatorName}
                onChange={(e) => setCreatorName(e.target.value)}
                placeholder="e.g., Priya"
                className="w-full rounded-xl border border-line-soft bg-lavender-bg/50 px-3.5 py-2.5 text-sm text-plum-dark outline-none focus:border-plum-primary focus:ring-2 focus:ring-plum-primary/15"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="circle-desc"
              className="mb-1.5 block text-xs font-semibold text-plum-dark"
            >
              Description
            </label>
            <textarea
              id="circle-desc"
              rows={2}
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              placeholder="A safe space to share period care tips, check in, and encourage each other."
              className="w-full rounded-xl border border-line-soft bg-lavender-bg/50 px-3.5 py-2.5 text-sm text-plum-dark outline-none focus:border-plum-primary focus:ring-2 focus:ring-plum-primary/15"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={creating || !newName.trim()}
              className="inline-flex items-center gap-2 rounded-xl bg-plum-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-plum-hover disabled:opacity-60"
            >
              {creating && <Loader2 className="h-4 w-4 animate-spin" />}
              Create Circle
            </button>
            {circles.length > 0 && (
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="rounded-xl px-4 py-2.5 text-sm font-medium text-muted-plum hover:bg-lavender-bg"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      )}

      {loading ? (
        <div className="card-shadow flex items-center justify-center gap-2 rounded-[20px] border border-line-soft bg-white p-12 text-sm text-muted-plum">
          <Loader2 className="h-5 w-5 animate-spin text-plum-primary" />
          Loading your Sakhi Circles from Supabase...
        </div>
      ) : (
        circles.length > 0 && (
          <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
            {/* Left list of circles */}
            <aside className="card-shadow h-fit rounded-[20px] border border-line-soft bg-white p-4">
              <div className="mb-3 flex items-center justify-between px-1">
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-plum">
                  Your Circles ({circles.length})
                </h3>
              </div>
              <div className="space-y-2">
                {circles.map((circle) => {
                  const isActive = activeCircle?.id === circle.id
                  return (
                    <button
                      key={circle.id}
                      type="button"
                      onClick={() => void handleOpenCircle(circle)}
                      className={`w-full rounded-2xl border p-3 text-left transition ${
                        isActive
                          ? 'border-plum-primary bg-card-lavender/80'
                          : 'border-line-soft bg-lavender-bg/40 hover:bg-card-lavender/40'
                      }`}
                    >
                      <p className="text-sm font-bold text-plum-dark">
                        {circle.name}
                      </p>
                      {circle.description && (
                        <p className="mt-0.5 line-clamp-2 text-[11px] text-muted-plum">
                          {circle.description}
                        </p>
                      )}
                    </button>
                  )
                })}
              </div>
            </aside>

            {/* Right active circle details */}
            {activeCircle && (
              <div className="space-y-5">
                {/* Shareable Link card */}
                <div className="card-shadow rounded-[20px] border border-plum-primary/20 bg-gradient-to-r from-[#EDE9FE] to-[#FCE7F3] p-5">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-plum-primary shadow-xs">
                      <Link2 className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-bold text-plum-dark">
                        Shareable Link
                      </h3>
                      <p className="mt-0.5 text-xs text-muted-plum">
                        Anyone with this URL opens{' '}
                        <strong className="text-plum-dark">
                          {activeCircle.name}
                        </strong>{' '}
                        directly from Supabase.
                      </p>

                      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                        <input
                          type="text"
                          readOnly
                          value={shareUrl}
                          onFocus={(e) => e.currentTarget.select()}
                          className="min-w-0 flex-1 rounded-xl border border-white/80 bg-white/90 px-3.5 py-2 text-xs font-medium text-plum-dark outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => void handleCopyLink()}
                          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-plum-primary px-4 py-2 text-xs font-bold text-white transition hover:bg-plum-hover"
                        >
                          {copied ? (
                            <>
                              <Check className="h-4 w-4" />
                              Copied!
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" />
                              Copy Link
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Members & Add/Join card */}
                <div className="card-shadow rounded-[20px] border border-line-soft bg-white p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line-soft pb-4">
                    <div>
                      <h3 className="text-lg font-extrabold text-plum-dark">
                        {activeCircle.name}
                      </h3>
                      {activeCircle.description && (
                        <p className="mt-1 text-xs text-muted-plum sm:text-sm">
                          {activeCircle.description}
                        </p>
                      )}
                    </div>
                    <span className="rounded-full bg-card-lavender px-3 py-1 text-xs font-bold text-plum-primary">
                      {members.length}{' '}
                      {members.length === 1 ? 'member' : 'members'}
                    </span>
                  </div>

                  {/* Join / Add member form */}
                  <form
                    onSubmit={handleAddMember}
                    className="mt-5 flex flex-col gap-3 rounded-2xl bg-lavender-bg/70 p-4 sm:flex-row sm:items-end"
                  >
                    <div className="flex-1">
                      <label
                        htmlFor="member-name"
                        className="mb-1 block text-xs font-semibold text-plum-dark"
                      >
                        Add or Join Member
                      </label>
                      <input
                        id="member-name"
                        type="text"
                        required
                        value={memberName}
                        onChange={(e) => setMemberName(e.target.value)}
                        placeholder="Enter member name (e.g., Ananya)"
                        className="w-full rounded-xl border border-line-soft bg-white px-3.5 py-2 text-sm text-plum-dark outline-none focus:border-plum-primary focus:ring-2 focus:ring-plum-primary/15"
                      />
                    </div>

                    <div className="sm:w-36">
                      <label
                        htmlFor="member-role"
                        className="mb-1 block text-xs font-semibold text-plum-dark"
                      >
                        Role
                      </label>
                      <select
                        id="member-role"
                        value={memberRole}
                        onChange={(e) => setMemberRole(e.target.value)}
                        className="w-full rounded-xl border border-line-soft bg-white px-3 py-2 text-sm text-plum-dark outline-none focus:border-plum-primary"
                      >
                        <option value="member">Member</option>
                        <option value="moderator">Moderator</option>
                        <option value="admin">Admin</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      disabled={addingMember || !memberName.trim()}
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-plum-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-plum-hover disabled:opacity-60"
                    >
                      {addingMember ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <UserPlus className="h-4 w-4" />
                      )}
                      Join Circle
                    </button>
                  </form>

                  {/* Members list */}
                  <div className="mt-5">
                    <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-plum">
                      Circle Members
                    </h4>
                    {loadingMembers ? (
                      <div className="flex items-center gap-2 py-6 text-xs text-muted-plum">
                        <Loader2 className="h-4 w-4 animate-spin text-plum-primary" />
                        Loading members...
                      </div>
                    ) : members.length === 0 ? (
                      <p className="rounded-xl bg-lavender-bg/50 px-4 py-6 text-center text-xs text-muted-plum">
                        No members yet — add the first member above!
                      </p>
                    ) : (
                      <ul className="divide-y divide-line-soft">
                        {members.map((m) => (
                          <li
                            key={m.id}
                            className="flex items-center justify-between gap-3 py-3"
                          >
                            <div className="flex items-center gap-3">
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-card-lavender text-xs font-bold text-plum-primary">
                                {(m.member_name.trim()[0] ?? '?').toUpperCase()}
                              </span>
                              <div>
                                <p className="text-sm font-semibold text-plum-dark">
                                  {m.member_name}
                                </p>
                                <p className="text-[11px] text-muted-plum">
                                  Joined{' '}
                                  {new Date(m.joined_at).toLocaleDateString()}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                                  m.role === 'admin'
                                    ? 'bg-card-pink text-pink-700'
                                    : m.role === 'moderator'
                                      ? 'bg-card-mint text-emerald-700'
                                      : 'bg-lavender-bg text-plum-primary'
                                }`}
                              >
                                {m.role}
                              </span>
                              <button
                                type="button"
                                onClick={() => void handleRemoveMember(m.id)}
                                title="Remove member"
                                aria-label={`Remove ${m.member_name}`}
                                className="rounded-lg p-1.5 text-muted-plum hover:bg-rose-50 hover:text-rose-600"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )
      )}
    </div>
  )
}
