import { useCallback, useEffect, useState } from 'react'
import { CalendarHeart, Loader2, Plus } from 'lucide-react'
import { CycleDonut } from '../components/CycleDonut'
import { supabase } from '../lib/supabase'
import { getGuestUserId } from '../lib/guestUser'
import type { NavRoute } from '../types/nav'
import type { Tables } from '../types/database.types'

type CycleLog = Tables<'cycle_logs'>
type SymptomLog = Tables<'symptom_logs'>
type CycleSummary = Tables<'cycle_summaries'>

interface TrackScreenProps {
  onNavigate: (route: NavRoute) => void
}

const SYMPTOM_OPTIONS = [
  'cramps',
  'headache',
  'bloating',
  'fatigue',
  'backache',
  'acne',
  'cravings',
  'tender_breasts',
]

export function TrackScreen({ onNavigate }: TrackScreenProps) {
  const [userId, setUserId] = useState<string | null>(null)
  const [summary, setSummary] = useState<CycleSummary | null>(null)
  const [cycles, setCycles] = useState<CycleLog[]>([])
  const [symptoms, setSymptoms] = useState<SymptomLog[]>([])
  const [loading, setLoading] = useState(true)
  const [feedback, setFeedback] = useState<string | null>(null)

  // Cycle form
  const [startDate, setStartDate] = useState(() =>
    new Date().toISOString().slice(0, 10),
  )
  const [endDate, setEndDate] = useState('')
  const [cycleNotes, setCycleNotes] = useState('')
  const [savingCycle, setSavingCycle] = useState(false)

  // Symptom form
  const [logDate, setLogDate] = useState(() =>
    new Date().toISOString().slice(0, 10),
  )
  const [flow, setFlow] = useState('medium')
  const [mood, setMood] = useState('calm')
  const [painLevel, setPainLevel] = useState(2)
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([])
  const [savingSymptom, setSavingSymptom] = useState(false)

  const fetchTrackingData = useCallback(async () => {
    const guestId = getGuestUserId()
    const [sumRes, cycRes, symRes] = await Promise.all([
      supabase.from('cycle_summaries').select('*').limit(1).maybeSingle(),
      supabase
        .from('cycle_logs')
        .select('*')
        .order('start_date', { ascending: false })
        .limit(12),
      supabase
        .from('symptom_logs')
        .select('*')
        .order('log_date', { ascending: false })
        .limit(12),
    ])

    return {
      userId: guestId,
      summary: sumRes.data ?? null,
      cycles: cycRes.data ?? [],
      symptoms: symRes.data ?? [],
    }
  }, [])

  const loadData = useCallback(async () => {
    setLoading(true)
    const next = await fetchTrackingData()
    setUserId(next.userId)
    setSummary(next.summary)
    setCycles(next.cycles)
    setSymptoms(next.symptoms)
    setLoading(false)
  }, [fetchTrackingData])

  useEffect(() => {
    let mounted = true
    void fetchTrackingData().then((next) => {
      if (!mounted) return
      setUserId(next.userId)
      setSummary(next.summary)
      setCycles(next.cycles)
      setSymptoms(next.symptoms)
      setLoading(false)
    })
    return () => {
      mounted = false
    }
  }, [fetchTrackingData])

  const handleSaveCycle = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!userId) {
      setFeedback('Please sign in under Settings to save personal cycle logs.')
      return
    }
    setSavingCycle(true)
    setFeedback(null)

    await supabase.from('user_profiles').upsert({ id: userId }, { onConflict: 'id', ignoreDuplicates: true }); const { error } = await supabase.from('cycle_logs').insert({
      user_id: userId,
      start_date: startDate,
      end_date: endDate || null,
      notes: cycleNotes.trim() || null,
    })

    setSavingCycle(false)
    if (error) {
      setFeedback(error.message)
      return
    }

    setCycleNotes('')
    setEndDate('')
    setFeedback('Cycle log saved to Supabase!')
    await loadData()
  }

  const toggleSymptom = (item: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(item) ? prev.filter((s) => s !== item) : [...prev, item],
    )
  }

  const handleSaveSymptom = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!userId) {
      setFeedback('Please sign in under Settings to save daily symptom logs.')
      return
    }
    setSavingSymptom(true)
    setFeedback(null)

    await supabase.from('user_profiles').upsert({ id: userId }, { onConflict: 'id', ignoreDuplicates: true }); const { error } = await supabase.from('symptom_logs').insert({
      user_id: userId,
      log_date: logDate,
      flow,
      mood,
      pain_level: painLevel,
      symptoms: selectedSymptoms,
    })

    setSavingSymptom(false)
    if (error) {
      setFeedback(error.message)
      return
    }

    setSelectedSymptoms([])
    setFeedback('Daily symptom log saved!')
    await loadData()
  }

  const avgCycle = Math.round(summary?.avg_cycle_length_days ?? 28)
  const totalCycles = summary?.total_logged_cycles ?? 0

  return (
    <div className="space-y-6">
      <section className="card-shadow grid gap-6 rounded-[22px] border border-white/80 bg-gradient-to-r from-[#DCFCE7] via-[#F7F3FC] to-[#EDE9FE] p-6 md:grid-cols-[1.2fr_auto] md:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
            <CalendarHeart className="h-3.5 w-3.5" />
            Cycle &amp; Symptom Tracker
          </span>
          <h2 className="mt-2 text-xl font-extrabold text-plum-dark sm:text-2xl">
            Monitor your cycle and symptoms
          </h2>
          <p className="mt-1 max-w-xl text-xs text-muted-plum sm:text-sm">
            Powered by Supabase tables <code className="font-semibold">cycle_logs</code>,{' '}
            <code className="font-semibold">symptom_logs</code>, and the{' '}
            <code className="font-semibold">cycle_summaries</code> view.
          </p>

          <div className="mt-4 flex flex-wrap gap-3">
            <div className="rounded-2xl bg-white/85 px-4 py-2.5">
              <p className="text-[11px] font-medium text-muted-plum">
                Average Cycle
              </p>
              <p className="text-lg font-extrabold text-plum-dark">
                {summary?.avg_cycle_length_days
                  ? `${summary.avg_cycle_length_days} days`
                  : 'â€”'}
              </p>
            </div>
            <div className="rounded-2xl bg-white/85 px-4 py-2.5">
              <p className="text-[11px] font-medium text-muted-plum">
                Logged Cycles
              </p>
              <p className="text-lg font-extrabold text-plum-dark">
                {totalCycles}
              </p>
            </div>
          </div>
        </div>

        <CycleDonut currentDay={12} cycleLength={avgCycle} />
      </section>

      {!userId && !loading && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-plum-primary/20 bg-card-lavender/70 px-4 py-3 text-xs text-plum-dark">
          <span>
            Because <code>cycle_logs</code> and <code>symptom_logs</code> link
            to your Supabase account, sign in once to save personal records.
          </span>
          <button
            type="button"
            onClick={() => onNavigate('settings')}
            className="rounded-xl bg-plum-primary px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-plum-hover"
          >
            Go to Settings â†’
          </button>
        </div>
      )}

      {feedback && (
        <div className="rounded-2xl border border-line-soft bg-white px-4 py-3 text-xs font-semibold text-plum-primary">
          {feedback}
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Log cycle */}
        <form
          onSubmit={handleSaveCycle}
          className="card-shadow space-y-4 rounded-[20px] border border-line-soft bg-white p-5 sm:p-6"
        >
          <h3 className="text-base font-bold text-plum-dark">Log Cycle Dates</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-plum-dark">
                Start Date *
              </label>
              <input
                type="date"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full rounded-xl border border-line-soft bg-lavender-bg/50 px-3 py-2 text-sm text-plum-dark"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-plum-dark">
                End Date
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full rounded-xl border border-line-soft bg-lavender-bg/50 px-3 py-2 text-sm text-plum-dark"
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-plum-dark">
              Notes
            </label>
            <input
              type="text"
              value={cycleNotes}
              onChange={(e) => setCycleNotes(e.target.value)}
              placeholder="Optional note..."
              className="w-full rounded-xl border border-line-soft bg-lavender-bg/50 px-3.5 py-2 text-sm text-plum-dark"
            />
          </div>
          <button
            type="submit"
            disabled={savingCycle}
            className="inline-flex items-center gap-2 rounded-xl bg-plum-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-plum-hover disabled:opacity-60"
          >
            {savingCycle ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
            Save Cycle Log
          </button>
        </form>

        {/* Log symptom */}
        <form
          onSubmit={handleSaveSymptom}
          className="card-shadow space-y-4 rounded-[20px] border border-line-soft bg-white p-5 sm:p-6"
        >
          <h3 className="text-base font-bold text-plum-dark">
            Log Daily Symptoms
          </h3>
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-plum-dark">
                Date
              </label>
              <input
                type="date"
                required
                value={logDate}
                onChange={(e) => setLogDate(e.target.value)}
                className="w-full rounded-xl border border-line-soft bg-lavender-bg/50 px-2.5 py-2 text-xs text-plum-dark"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-plum-dark">
                Flow
              </label>
              <select
                value={flow}
                onChange={(e) => setFlow(e.target.value)}
                className="w-full rounded-xl border border-line-soft bg-lavender-bg/50 px-2.5 py-2 text-xs text-plum-dark"
              >
                <option value="none">None</option>
                <option value="light">Light</option>
                <option value="medium">Medium</option>
                <option value="heavy">Heavy</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-plum-dark">
                Mood
              </label>
              <select
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                className="w-full rounded-xl border border-line-soft bg-lavender-bg/50 px-2.5 py-2 text-xs text-plum-dark"
              >
                <option value="calm">Calm</option>
                <option value="happy">Happy</option>
                <option value="tired">Tired</option>
                <option value="irritable">Irritable</option>
                <option value="anxious">Anxious</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-plum-dark">
              Pain Level: {painLevel} / 10
            </label>
            <input
              type="range"
              min={0}
              max={10}
              value={painLevel}
              onChange={(e) => setPainLevel(Number(e.target.value))}
              className="w-full accent-plum-primary"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {SYMPTOM_OPTIONS.map((item) => {
              const active = selectedSymptoms.includes(item)
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleSymptom(item)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold capitalize transition ${
                    active
                      ? 'bg-plum-primary text-white'
                      : 'bg-lavender-bg text-plum-dark hover:bg-card-lavender'
                  }`}
                >
                  {item.replace('_', ' ')}
                </button>
              )
            })}
          </div>

          <button
            type="submit"
            disabled={savingSymptom}
            className="inline-flex items-center gap-2 rounded-xl bg-plum-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-plum-hover disabled:opacity-60"
          >
            {savingSymptom ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
            Save Symptom Log
          </button>
        </form>
      </div>

      {/* Recent history */}
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="card-shadow rounded-[20px] border border-line-soft bg-white p-5">
          <h3 className="mb-3 text-sm font-bold text-plum-dark">
            Recent Cycle Logs
          </h3>
          {cycles.length === 0 ? (
            <p className="text-xs text-muted-plum">No cycles logged yet.</p>
          ) : (
            <ul className="divide-y divide-line-soft text-xs">
              {cycles.map((c) => (
                <li key={c.id} className="flex items-center justify-between py-2.5">
                  <span className="font-semibold text-plum-dark">
                    {c.start_date}
                    {c.end_date ? ` â†’ ${c.end_date}` : ' (ongoing)'}
                  </span>
                  {c.notes && (
                    <span className="text-muted-plum">{c.notes}</span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card-shadow rounded-[20px] border border-line-soft bg-white p-5">
          <h3 className="mb-3 text-sm font-bold text-plum-dark">
            Recent Symptom Logs
          </h3>
          {symptoms.length === 0 ? (
            <p className="text-xs text-muted-plum">No symptom logs yet.</p>
          ) : (
            <ul className="divide-y divide-line-soft text-xs">
              {symptoms.map((s) => (
                <li key={s.id} className="py-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-plum-dark">
                      {s.log_date}
                    </span>
                    <span className="text-muted-plum capitalize">
                      {s.flow ?? 'â€”'} Â· {s.mood ?? 'â€”'} Â· pain{' '}
                      {s.pain_level ?? 0}/10
                    </span>
                  </div>
                  {s.symptoms.length > 0 && (
                    <p className="mt-1 text-[11px] text-plum-primary capitalize">
                      {s.symptoms.map((x) => x.replace('_', ' ')).join(', ')}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

