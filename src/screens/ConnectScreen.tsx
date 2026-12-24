import { useEffect, useState } from 'react'
import { Loader2, MapPin, Search, Stethoscope, Video } from 'lucide-react'
import { supabase } from '../lib/supabase'
import type { Tables } from '../types/database.types'

type Doctor = Tables<'doctors'>

export function ConnectScreen() {
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [onlineOnly, setOnlineOnly] = useState(false)

  useEffect(() => {
    let active = true
    async function load() {
      setLoading(true)
      const { data } = await supabase
        .from('doctors')
        .select('*')
        .order('name', { ascending: true })
      if (!active) return
      setDoctors(data ?? [])
      setLoading(false)
    }
    void load()
    return () => {
      active = false
    }
  }, [])

  const filtered = doctors.filter((d) => {
    if (onlineOnly && !d.offers_online) return false
    const q = query.trim().toLowerCase()
    if (!q) return true
    return (
      d.name.toLowerCase().includes(q) ||
      d.specialty.toLowerCase().includes(q) ||
      d.city.toLowerCase().includes(q)
    )
  })

  return (
    <div className="space-y-6">
      <section className="card-shadow rounded-[22px] border border-white/80 bg-gradient-to-r from-[#E0F2FE] via-[#F7F3FC] to-[#EDE9FE] p-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-2.5 py-0.5 text-[11px] font-bold text-sky-700">
          <Stethoscope className="h-3.5 w-3.5" />
          Doctor Discovery
        </span>
        <h2 className="mt-2 text-xl font-extrabold text-plum-dark sm:text-2xl">
          Find verified doctors
        </h2>
        <p className="mt-1 max-w-xl text-xs text-muted-plum sm:text-sm">
          Loaded live from the <code className="font-semibold">doctors</code> table in
          Supabase. Search by specialty, city, or doctor name.
        </p>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-plum" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search gynecologist, PCOS, Bengaluru..."
              className="w-full rounded-xl border border-white/80 bg-white/90 py-2.5 pl-10 pr-4 text-sm text-plum-dark outline-none focus:border-plum-primary"
            />
          </div>
          <button
            type="button"
            onClick={() => setOnlineOnly((prev) => !prev)}
            className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
              onlineOnly
                ? 'bg-plum-primary text-white'
                : 'bg-white/90 text-plum-dark hover:bg-white'
            }`}
          >
            <Video className="h-4 w-4" />
            Online Consults
          </button>
        </div>
      </section>

      {loading ? (
        <div className="flex items-center justify-center gap-2 py-12 text-sm text-muted-plum">
          <Loader2 className="h-5 w-5 animate-spin text-plum-primary" />
          Loading doctors...
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((doc) => (
            <article
              key={doc.id}
              className="card-shadow flex flex-col justify-between rounded-[20px] border border-line-soft bg-white p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-plum-dark">
                      {doc.name}
                    </h3>
                    <p className="text-xs font-semibold text-plum-primary">
                      {doc.specialty}
                    </p>
                  </div>
                  {doc.offers_online && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-card-blue px-2.5 py-0.5 text-[10px] font-bold text-sky-700">
                      <Video className="h-3 w-3" />
                      Online
                    </span>
                  )}
                </div>

                <p className="mt-2 inline-flex items-center gap-1 text-xs text-muted-plum">
                  <MapPin className="h-3.5 w-3.5" />
                  {doc.clinic_name ? `${doc.clinic_name}, ` : ''}
                  {doc.city}
                </p>

                {doc.bio && (
                  <p className="mt-2 text-xs leading-relaxed text-plum-dark/75">
                    {doc.bio}
                  </p>
                )}

                {doc.languages.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {doc.languages.map((lang) => (
                      <span
                        key={lang}
                        className="rounded-full bg-lavender-bg px-2.5 py-0.5 text-[10px] font-semibold text-plum-dark/80"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-line-soft pt-3">
                <span className="text-sm font-extrabold text-plum-dark">
                  {doc.consultation_fee != null
                    ? `₹${doc.consultation_fee}`
                    : 'Fee on inquiry'}
                </span>
                <span className="text-xs font-semibold text-plum-primary">
                  {doc.contact ?? 'Sample listing'}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
