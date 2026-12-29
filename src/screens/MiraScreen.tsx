import { useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Bookmark,
  Check,
  Copy,
  Globe,
  Loader2,
  Mic,
  MicOff,
  MessageCircle,
  Send,
  Stethoscope,
  Trash2,
} from 'lucide-react'
import { LotusIcon } from '../components/LotusIcon'
import { MiraButterflyIcon } from '../components/MiraButterflyIcon'
import { MIRA_LANG_LIST, MIRA_LOCALES, type MiraLang } from '../data/docs/miraLocales'
import { searchKnowledgeBaseTop } from '../data/miraKnowledgeBase'
import { supabase } from '../lib/supabase'
import type { Tables } from '../types/database.types'
import type { NavRoute } from '../types/nav'

type Doctor = Tables<'doctors'>
type Product = Tables<'menstrual_products'>

interface MiraSourceRef {
  title: string
  source: string
  fileName: string
}

interface MiraMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  created_at: string
  isEscalation?: boolean
  lang?: MiraLang
  sources?: MiraSourceRef[]
}

interface SavedMiraItem {
  id: string
  content: string
  lang: MiraLang
  savedAt: string
}

interface MiraScreenProps {
  userId: string
  onNavigate: (route: NavRoute) => void
}

interface SpeechRecognitionAlternativeLike {
  transcript: string
}

interface SpeechRecognitionResultLike {
  [index: number]: SpeechRecognitionAlternativeLike
  isFinal: boolean
  length: number
}

interface SpeechRecognitionEventLike {
  results: {
    [index: number]: SpeechRecognitionResultLike
    length: number
  }
}

interface SpeechRecognitionLike {
  lang: string
  continuous: boolean
  interimResults: boolean
  onresult: ((event: SpeechRecognitionEventLike) => void) | null
  onerror: ((event: { error?: string }) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike

const SAVED_STORAGE_KEY = 'sakhichakra_mira_saved'
const LANG_STORAGE_KEY = 'sakhichakra_mira_lang'

function getSpeechConstructor(): SpeechRecognitionConstructor | null {
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor
    webkitSpeechRecognition?: SpeechRecognitionConstructor
  }
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null
}

function loadSavedItems(): SavedMiraItem[] {
  try {
    const raw = window.localStorage.getItem(SAVED_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    return Array.isArray(parsed) ? (parsed as SavedMiraItem[]) : []
  } catch {
    return []
  }
}

function detectIntent(
  text: string,
): 'urgent' | 'cramps' | 'iron' | 'cycle' | 'products' | 'fallback' {
  const lower = text.toLowerCase()
  const urgentKeywords = [
    'severe',
    'heavy bleed',
    'bleeding',
    'faint',
    'fever',
    'dizzy',
    'emergency',
    'urgent',
    'clot',
    'à¤¤à¥‡à¤œà¤¼ à¤¦à¤°à¥à¤¦',
    'à¤œà¤¼à¥à¤¯à¤¾à¤¦à¤¾ à¤¬à¥à¤²à¥€à¤¡à¤¿à¤‚à¤—',
    'à¤šà¤•à¥à¤•à¤°',
    'à¤¬à¥à¤–à¤¾à¤°',
    'à¤¤à¥€à¤µà¥à¤° à¤µà¥‡à¤¦à¤¨à¤¾',
    'à¤œà¤¾à¤¸à¥à¤¤ à¤°à¤•à¥à¤¤à¤¸à¥à¤¤à¥à¤°à¤¾à¤µ',
    'à¨¤à©‡à¨œà¨¼ à¨¦à¨°à¨¦',
    'à¨œà¨¼à¨¿à¨†à¨¦à¨¾ à¨¬à¨²à©€à¨¡à¨¿à©°à¨—',
    'à´•à´Ÿàµà´¤àµà´¤ à´µàµ‡à´¦à´¨',
    'à´…à´®à´¿à´¤ à´°à´•àµà´¤à´¸àµà´°à´¾à´µà´‚',
  ]
  if (urgentKeywords.some((k) => lower.includes(k))) return 'urgent'

  const crampKeywords = [
    'cramp',
    'pain',
    'ache',
    'à¤à¤‚à¤ à¤¨',
    'à¤•à¥à¤°à¥ˆà¤®à¥à¤ª',
    'à¤ªà¥‹à¤Ÿ',
    'à¤¦à¥à¤–à¤¤à¥‡',
    'à¨¦à¨°à¨¦',
    'à´µàµ‡à´¦à´¨',
  ]
  if (crampKeywords.some((k) => lower.includes(k))) return 'cramps'

  const ironKeywords = [
    'iron',
    'food',
    'diet',
    'spinach',
    'eat',
    'nutrition',
    'à¤†à¤¯à¤°à¤¨',
    'à¤­à¥‹à¤œà¤¨',
    'à¤²à¥‹à¤¹à¤¯à¥à¤•à¥à¤¤',
    'à¤†à¤¹à¤¾à¤°',
    'à¨†à¨‡à¨°à¨¨',
    'à¨–à©à¨°à¨¾à¨•',
    'à´‡à´°àµà´®àµà´ªàµ',
    'à´­à´•àµà´·à´£à´‚',
  ]
  if (ironKeywords.some((k) => lower.includes(k))) return 'iron'

  const productKeywords = [
    'product',
    'pad',
    'tampon',
    'cup',
    'disc',
    'underwear',
    'compare',
    'à¤ªà¥à¤°à¥‹à¤¡à¤•à¥à¤Ÿ',
    'à¤‰à¤¤à¥à¤ªà¤¾à¤¦à¤¨',
    'à¨ªà©à¨°à©‹à¨¡à¨•à¨Ÿ',
    'à´‰àµ½à´ªàµà´ªà´¨àµà´¨',
  ]
  if (productKeywords.some((k) => lower.includes(k))) return 'products'

  const cycleKeywords = [
    'cycle',
    'normal',
    'length',
    'late',
    'regular',
    'irregular',
    'period',
    'à¤¸à¤¾à¤‡à¤•à¤¿à¤²',
    'à¤šà¤•à¥à¤°',
    'à¨¸à¨¾à¨ˆà¨•à¨²',
    'à´†àµ¼à´¤àµà´¤à´µà´šà´•àµà´°à´‚',
  ]
  if (cycleKeywords.some((k) => lower.includes(k))) return 'cycle'

  return 'fallback'
}

export function MiraScreen({ userId, onNavigate }: MiraScreenProps) {
  const [lang, setLang] = useState<MiraLang>(() => {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY) as MiraLang | null
    return stored && stored in MIRA_LOCALES ? stored : 'en'
  })
  const locale = MIRA_LOCALES[lang]

  const [activeTab, setActiveTab] = useState<'chat' | 'saved'>('chat')
  const [messages, setMessages] = useState<MiraMessage[]>([])
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [cycleSummary, setCycleSummary] = useState<{
    avg: number | null
    total: number
  }>({ avg: null, total: 0 })

  const [savedItems, setSavedItems] = useState<SavedMiraItem[]>(() =>
    loadSavedItems(),
  )
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  // Voice dictation state
  const [listening, setListening] = useState(false)
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null)
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null)
  const messagesEndRef = useRef<HTMLDivElement | null>(null)

  const speechSupported = useMemo(() => getSpeechConstructor() !== null, [])

  useEffect(() => {
    let mounted = true
    async function hydrate() {
      const [msgRes, docRes, prodRes, sumRes] = await Promise.all([
        supabase
          .from('chat_messages')
          .select('id, role, content, created_at')
          .eq('user_id', userId)
          .order('created_at', { ascending: true })
          .limit(60),
        supabase.from('doctors').select('*').order('name', { ascending: true }).limit(3),
        supabase
          .from('menstrual_products')
          .select('*')
          .order('rating', { ascending: false })
          .limit(3),
        supabase
          .from('cycle_summaries')
          .select('avg_cycle_length_days, total_logged_cycles')
          .eq('user_id', userId)
          .limit(1)
          .maybeSingle(),
      ])

      if (!mounted) return

      setDoctors(docRes.data ?? [])
      setProducts(prodRes.data ?? [])
      setCycleSummary({
        avg: sumRes.data?.avg_cycle_length_days ?? null,
        total: sumRes.data?.total_logged_cycles ?? 0,
      })

      const storedMessages = msgRes.data ?? []
      if (storedMessages.length > 0) {
        setMessages(
          storedMessages.map((m) => ({
            id: m.id,
            role: m.role === 'user' ? 'user' : 'assistant',
            content: m.content,
            created_at: m.created_at,
            isEscalation:
              m.role !== 'user' && detectIntent(m.content) === 'urgent',
          })),
        )
      } else {
        setMessages([
          {
            id: 'welcome-mira',
            role: 'assistant',
            content: MIRA_LOCALES[lang].greeting,
            created_at: new Date().toISOString(),
            lang,
          },
        ])
      }
      setLoading(false)
    }

    void hydrate()
    return () => {
      mounted = false
      recognitionRef.current?.stop()
    }
    // Load initial Supabase data once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length, activeTab])

  const handleLanguageChange = (nextLang: MiraLang) => {
    setLang(nextLang)
    window.localStorage.setItem(LANG_STORAGE_KEY, nextLang)
    setVoiceNotice(null)
    if (listening) {
      recognitionRef.current?.stop()
      setListening(false)
    }
    // Update greeting message if user hasn't started chatting yet
    setMessages((prev) =>
      prev.length === 1 && prev[0].id === 'welcome-mira'
        ? [{ ...prev[0], content: MIRA_LOCALES[nextLang].greeting, lang: nextLang }]
        : prev,
    )
  }

  const toggleVoice = () => {
    if (listening) {
      recognitionRef.current?.stop()
      setListening(false)
      return
    }

    const Ctor = getSpeechConstructor()
    if (!Ctor) {
      setVoiceNotice(
        'Voice dictation is not supported in this browser. Try Chrome or Edge, or type your question below.',
      )
      return
    }

    try {
      setVoiceNotice(null)
      const recognition = new Ctor()
      recognition.lang = locale.speechLang
      recognition.continuous = false
      recognition.interimResults = true

      recognition.onresult = (event) => {
        let combined = ''
        for (let i = 0; i < event.results.length; i += 1) {
          combined += event.results[i][0]?.transcript ?? ''
        }
        setInput(combined.trim())
      }

      recognition.onerror = (event) => {
        setListening(false)
        if (event.error === 'not-allowed') {
          setVoiceNotice(
            'Microphone access was blocked. Please allow microphone permission or type below.',
          )
        } else {
          setVoiceNotice('Could not capture voice right now â€” please try again or type.')
        }
      }

      recognition.onend = () => {
        setListening(false)
      }

      recognitionRef.current = recognition
      recognition.start()
      setListening(true)
    } catch {
      setListening(false)
      setVoiceNotice('Could not start voice dictation. Please type your message below.')
    }
  }

  const buildReply = (
    text: string,
  ): { content: string; isEscalation: boolean; sources: MiraSourceRef[] } => {
    const intent = detectIntent(text)
    const kbMatches = searchKnowledgeBaseTop(text, 2)
    const primaryMatch = kbMatches[0]
    const secondaryMatch =
      kbMatches[1] && kbMatches[1].score >= 4 ? kbMatches[1] : undefined
    const selectedMatches = [primaryMatch, secondaryMatch].filter(
      (m): m is NonNullable<typeof m> => Boolean(m),
    )

    const sources: MiraSourceRef[] = selectedMatches.map((m) => ({
      title: m.entry.title,
      source: m.entry.source,
      fileName: m.entry.fileName,
    }))

    if (intent === 'urgent') {
      const doctorFlags = selectedMatches.filter(
        (m) => m.entry.category === 'doctor_flags',
      )
      const grounded =
        lang === 'en' && doctorFlags.length > 0
          ? ` ${doctorFlags.map((m) => m.entry.summary).join(' ')}`
          : ''
      const sourceNote =
        lang === 'en' && doctorFlags.length > 0
          ? ` (Source: ${[...new Set(doctorFlags.map((m) => m.entry.source))].join('; ')})`
          : ''
      return {
        content: `${locale.replies.urgent}${grounded}${sourceNote}`,
        isEscalation: true,
        sources: doctorFlags.map((m) => ({
          title: m.entry.title,
          source: m.entry.source,
          fileName: m.entry.fileName,
        })),
      }
    }

    // Use top matching document excerpts from miraKnowledgeBase.ts as grounded context
    if (selectedMatches.length > 0 && (lang === 'en' || intent === 'fallback')) {
      const isDoctorGuidance = selectedMatches.some(
        (m) => m.entry.category === 'doctor_flags',
      )
      const excerptText = selectedMatches
        .map((m) => m.entry.summary)
        .join(' ')
      const hasCycleFaq = selectedMatches.some(
        (m) => m.entry.category === 'cycle_faq',
      )
      const hasProducts = selectedMatches.some(
        (m) => m.entry.category === 'hygiene_products',
      )
      const personalNote =
        hasCycleFaq && cycleSummary.total > 0
          ? cycleSummary.avg
            ? ` (Your Track data shows ${cycleSummary.total} logged cycles with an average of ${cycleSummary.avg} days.)`
            : ` (You currently have ${cycleSummary.total} cycle logged in Track.)`
          : ''
      const productNote =
        hasProducts && products.length > 0
          ? ` Top picks in Choose: ${products
              .map((p) => `${p.name} (${p.price != null ? `₹${p.price}` : p.category})`)
              .join(', ')}.`
          : ''
      const uniqueSourceTitles = [
        ...new Set(selectedMatches.map((m) => m.entry.source)),
      ]

      return {
        content: `${excerptText}${personalNote}${productNote} (Source: ${uniqueSourceTitles.join('; ')})`,
        isEscalation: isDoctorGuidance,
        sources,
      }
    }

    if (intent === 'cycle' && cycleSummary.total > 0) {
      const personalNote = cycleSummary.avg
        ? ` (Your Track data shows ${cycleSummary.total} logged cycles with an average of ${cycleSummary.avg} days.)`
        : ` (You currently have ${cycleSummary.total} cycle logged in Track.)`
      return {
        content: `${locale.replies.cycle}${personalNote}`,
        isEscalation: false,
        sources: [],
      }
    }
    if (intent === 'products' && products.length > 0) {
      const topList = products
        .map((p) => `${p.name} (${p.price != null ? `₹${p.price}` : p.category})`)
        .join(', ')
      return {
        content: `${locale.replies.products} Top picks from our catalog: ${topList}. Visit Choose to compare side by side.`,
        isEscalation: false,
        sources: [],
      }
    }
    return { content: locale.replies[intent], isEscalation: false, sources: [] }
  }

  const handleSend = async (promptText?: string) => {
    const text = (promptText ?? input).trim()
    if (!text || sending) return

    if (listening) {
      recognitionRef.current?.stop()
      setListening(false)
    }

    setActiveTab('chat')
    setInput('')
    setSending(true)

    const { content: replyContent, isEscalation, sources } = buildReply(text)
    const userMsg: MiraMessage = {
      id: `local-u-${Date.now()}`,
      role: 'user',
      content: text,
      created_at: new Date().toISOString(),
      lang,
    }
    const assistantMsg: MiraMessage = {
      id: `local-a-${Date.now() + 1}`,
      role: 'assistant',
      content: replyContent,
      created_at: new Date().toISOString(),
      isEscalation,
      lang,
      sources,
    }

    setMessages((prev) => [...prev, userMsg, assistantMsg])

    if (userId) {
      await supabase.from('chat_messages').insert([
        { user_id: userId, role: 'user', content: text },
        { user_id: userId, role: 'assistant', content: replyContent },
      ])
    }

    setSending(false)
  }

  const toggleSaveMessage = (msg: MiraMessage) => {
    setSavedItems((prev) => {
      const exists = prev.some((item) => item.id === msg.id)
      const next = exists
        ? prev.filter((item) => item.id !== msg.id)
        : [
            {
              id: msg.id,
              content: msg.content,
              lang: msg.lang ?? lang,
              savedAt: new Date().toISOString(),
            },
            ...prev,
          ]
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }

  const handleRemoveSaved = (id: string) => {
    setSavedItems((prev) => {
      const next = prev.filter((item) => item.id !== id)
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }

  const handleCopy = async (id: string, content: string) => {
    try {
      await navigator.clipboard.writeText(content)
    } catch {
      const area = document.createElement('textarea')
      area.value = content
      document.body.appendChild(area)
      area.select()
      document.execCommand('copy')
      document.body.removeChild(area)
    }
    setCopiedId(id)
    window.setTimeout(() => setCopiedId(null), 1600)
  }

  const handleClearChat = () => {
    setMessages([
      {
        id: 'welcome-mira',
        role: 'assistant',
        content: locale.greeting,
        created_at: new Date().toISOString(),
        lang,
      },
    ])
  }

  return (
    <div className="space-y-4">
      {/* Branded MIRA Header with Lotus + Butterfly, Language Selector & Saved Drawer toggle */}
      <section className="card-shadow flex flex-col gap-4 rounded-[22px] border border-white/80 bg-gradient-to-r from-[#FDE7F3] via-[#F7ECFD] to-[#E8DCFD] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <div className="flex items-center gap-1 rounded-2xl bg-white/85 px-2.5 py-1.5 shadow-xs ring-1 ring-white">
            <LotusIcon className="h-8 w-10 shrink-0" />
            <span className="h-6 w-px bg-line-soft" aria-hidden="true" />
            <MiraButterflyIcon className="h-12 w-14 sm:h-11 sm:w-12 shrink-0" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold leading-tight text-[#4A176D] sm:text-2xl">
              {locale.title}
            </h2>
            <p className="text-xs font-medium text-[#69487A] sm:text-sm">
              {locale.subtitle}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Language Selector Dropdown */}
          <label className="relative inline-flex items-center">
            <Globe className="pointer-events-none absolute left-3 h-4 w-4 text-plum-primary" />
            <select
              aria-label="Select MIRA language"
              value={lang}
              onChange={(e) => handleLanguageChange(e.target.value as MiraLang)}
              className="rounded-full border border-white/90 bg-white/90 py-2 pl-9 pr-4 text-xs font-bold text-[#3B0764] shadow-xs outline-none focus:border-plum-primary focus:ring-2 focus:ring-plum-primary/20"
            >
              {MIRA_LANG_LIST.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>

          {/* Chat / Saved Tab Toggle */}
          <div className="inline-flex rounded-full border border-white/90 bg-white/75 p-1 shadow-xs">
            <button
              type="button"
              onClick={() => setActiveTab('chat')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                activeTab === 'chat'
                  ? 'bg-plum-primary text-white shadow-xs'
                  : 'text-[#4A176D] hover:bg-white'
              }`}
            >
              <MessageCircle className="h-3.5 w-3.5" />
              {locale.chatTab}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('saved')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                activeTab === 'saved'
                  ? 'bg-plum-primary text-white shadow-xs'
                  : 'text-[#4A176D] hover:bg-white'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              {locale.savedTab}
              <span
                className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                  activeTab === 'saved'
                    ? 'bg-white/25 text-white'
                    : 'bg-card-lavender text-plum-primary'
                }`}
              >
                {savedItems.length}
              </span>
            </button>
          </div>
        </div>
      </section>

      {activeTab === 'saved' ? (
        /* Saved Items Drawer / Panel */
        <section className="card-shadow min-h-[460px] rounded-[22px] border border-line-soft bg-white p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between border-b border-line-soft pb-3">
            <div className="flex items-center gap-2.5">
              <MiraButterflyIcon className="h-8 w-9" />
              <div>
                <h3 className="text-base font-extrabold text-[#3B0764]">
                  {locale.savedTab} ({savedItems.length})
                </h3>
                <p className="text-xs text-muted-plum">
                  Bookmarked guidance from Mira for quick reference.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('chat')}
              className="rounded-full bg-card-lavender px-3.5 py-1.5 text-xs font-bold text-plum-primary hover:bg-card-lavender-pill"
            >
              Back to Chat â†’
            </button>
          </div>

          {savedItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <MiraButterflyIcon className="mb-3 h-16 w-20 opacity-85" />
              <p className="max-w-sm text-sm font-medium text-muted-plum">
                {locale.emptySaved}
              </p>
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {savedItems.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-line-soft bg-lavender-bg/55 p-4"
                >
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-card-pink px-2.5 py-0.5 text-[10px] font-bold text-[#6D1B4B]">
                        {MIRA_LOCALES[item.lang]?.nativeLabel ?? 'English'}
                      </span>
                      <span className="text-[11px] text-muted-plum">
                        {new Date(item.savedAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-plum-dark">
                      {item.content}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-end gap-2 border-t border-line-soft/70 pt-2.5">
                    <button
                      type="button"
                      onClick={() => void handleCopy(item.id, item.content)}
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-plum-primary hover:bg-white"
                    >
                      {copiedId === item.id ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copiedId === item.id ? 'Copied' : 'Copy'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemoveSaved(item.id)}
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          <p className="mt-6 text-center text-[11px] font-medium text-muted-plum">
            {locale.disclaimer}
          </p>
        </section>
      ) : (
        /* Main Live Chat Container */
        <div className="card-shadow flex h-[560px] flex-col overflow-hidden rounded-[22px] border border-line-soft bg-white">
          {/* Sub-header status */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line-soft bg-canvas px-4 py-2 text-[11px]">
            <span className="inline-flex items-center gap-1.5 font-medium text-muted-plum">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {userId
                ? 'Synced to Supabase chat_messages'
                : 'Guest mode â€” sign in under Settings to sync history'}
            </span>
            <div className="flex items-center gap-3">
              {!userId && (
                <button
                  type="button"
                  onClick={() => onNavigate('settings')}
                  className="font-bold text-plum-primary hover:underline"
                >
                  Sign in â†’
                </button>
              )}
              <button
                type="button"
                onClick={handleClearChat}
                className="font-semibold text-muted-plum hover:text-plum-dark"
              >
                New Chat
              </button>
            </div>
          </div>

          {/* Messages area */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-[#FDFBFE] p-4 sm:p-5">
            {loading ? (
              <div className="flex h-full items-center justify-center gap-2 text-xs text-muted-plum">
                <Loader2 className="h-4 w-4 animate-spin text-plum-primary" />
                Loading Mira conversation...
              </div>
            ) : (
              messages.map((msg) => {
                const isUser = msg.role === 'user'
                const isSaved = savedItems.some((s) => s.id === msg.id)

                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2.5 ${
                      isUser ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {!isUser && (
                      <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-card-pink ring-1 ring-pink-200">
                        <MiraButterflyIcon className="h-8 w-9" />
                      </div>
                    )}

                    <div
                      className={`max-w-[84%] space-y-2 ${
                        isUser ? 'items-end' : 'items-start'
                      }`}
                    >
                      <div
                        className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                          isUser
                            ? 'bg-gradient-to-r from-[#8B2FB5] to-[#6D288C] text-white shadow-xs'
                            : 'border border-line-soft bg-white text-plum-dark shadow-xs'
                        }`}
                      >
                        {!isUser && (
                          <div className="mb-1 flex items-center justify-between gap-4">
                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#9D174D]">
                              Mira
                            </span>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => void handleCopy(msg.id, msg.content)}
                                title="Copy reply"
                                className="rounded-md p-1 text-muted-plum hover:bg-lavender-bg hover:text-plum-primary"
                              >
                                {copiedId === msg.id ? (
                                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                                ) : (
                                  <Copy className="h-3.5 w-3.5" />
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => toggleSaveMessage(msg)}
                                title={isSaved ? 'Remove from Saved' : 'Save reply'}
                                className={`rounded-md p-1 transition ${
                                  isSaved
                                    ? 'bg-card-pink text-[#B82068]'
                                    : 'text-muted-plum hover:bg-lavender-bg hover:text-plum-primary'
                                }`}
                              >
                                <Bookmark
                                  className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`}
                                />
                              </button>
                            </div>
                          </div>
                        )}
                        <p>{msg.content}</p>
                        {!isUser && msg.sources && msg.sources.length > 0 && (
                          <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-line-soft/70 pt-2">
                            {msg.sources.map((src) => (
                              <span
                                key={`${src.fileName}-${src.title}`}
                                title={src.fileName}
                                className="inline-flex items-center gap-1 rounded-full bg-card-lavender/75 px-2.5 py-0.5 text-[10px] font-semibold text-[#4C1D95]"
                              >
                                <BookOpen className="h-3 w-3 shrink-0" />
                                {src.source} — {src.title}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Escalation care card with mandatory "No diagnosis is made." */}
                      {msg.isEscalation && (
                        <div className="rounded-2xl border border-rose-200 bg-gradient-to-br from-[#FFF1F2] via-[#FDF2F8] to-[#F5F3FF] p-4 shadow-xs">
                          <div className="flex items-start gap-2.5">
                            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                            <div className="space-y-2 text-xs">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-extrabold text-rose-800">
                                  {locale.escalationBadge}
                                </span>
                                <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#6D1B4B] ring-1 ring-rose-200">
                                  {locale.noDiagnosis}
                                </span>
                              </div>
                              <p className="leading-relaxed text-plum-dark/85">
                                {locale.escalationNote}
                              </p>

                              {doctors.length > 0 && (
                                <div className="grid gap-1.5 pt-1 sm:grid-cols-2">
                                  {doctors.slice(0, 2).map((doc) => (
                                    <div
                                      key={doc.id}
                                      className="rounded-xl bg-white/90 px-3 py-2 ring-1 ring-rose-100"
                                    >
                                      <p className="font-bold text-plum-dark">
                                        {doc.name}
                                      </p>
                                      <p className="text-[11px] text-muted-plum">
                                        {doc.specialty} Â· {doc.city}
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              )}

                              <div className="flex flex-wrap gap-2 pt-1">
                                <button
                                  type="button"
                                  onClick={() => onNavigate('connect')}
                                  className="inline-flex items-center gap-1.5 rounded-full bg-plum-primary px-3.5 py-1.5 text-[11px] font-bold text-white hover:bg-plum-hover"
                                >
                                  <Stethoscope className="h-3.5 w-3.5" />
                                  Find a Doctor â†’
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onNavigate('track')}
                                  className="inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold text-plum-primary ring-1 ring-plum-primary/25 hover:bg-card-lavender"
                                >
                                  Log Symptoms
                                  <ArrowRight className="h-3 w-3" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* One-tap suggestion chips */}
          <div className="flex gap-2 overflow-x-auto border-t border-line-soft bg-lavender-bg/55 px-4 py-2.5">
            {locale.chips.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => void handleSend(chip)}
                className="shrink-0 rounded-full border border-line-soft bg-white px-3 py-1 text-[11px] font-semibold text-[#4A176D] transition hover:border-plum-primary/40 hover:bg-card-pink/60"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Voice notice if unsupported or blocked */}
          {voiceNotice && (
            <div className="border-t border-amber-200 bg-amber-50 px-4 py-1.5 text-[11px] font-medium text-amber-800">
              {voiceNotice}
            </div>
          )}

          {/* Input bar + Voice Dictation */}
          <div className="border-t border-line-soft bg-white px-3 pt-3 pb-2.5">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                void handleSend()
              }}
              className="flex items-center gap-2"
            >
              <button
                type="button"
                onClick={toggleVoice}
                aria-label={
                  listening ? 'Stop voice dictation' : 'Start voice dictation'
                }
                title={
                  speechSupported
                    ? listening
                      ? 'Stop listening'
                      : `Speak in ${locale.nativeLabel}`
                    : 'Voice dictation unavailable in this browser'
                }
                className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
                  listening
                    ? 'animate-pulse bg-rose-500 text-white shadow-sm'
                    : 'border border-line-soft bg-card-pink/60 text-[#9D174D] hover:bg-card-pink'
                }`}
              >
                {listening ? (
                  <MicOff className="h-4 w-4" />
                ) : (
                  <Mic className="h-4 w-4" />
                )}
              </button>

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  listening ? `Listening (${locale.nativeLabel})...` : locale.placeholder
                }
                className="flex-1 rounded-xl border border-line-soft bg-lavender-bg/45 px-4 py-2.5 text-sm text-plum-dark outline-none focus:border-plum-primary focus:ring-2 focus:ring-plum-primary/15"
              />

              <button
                type="submit"
                disabled={!input.trim() || sending}
                aria-label="Send message to Mira"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-[#8B2FB5] to-[#6D288C] text-white shadow-xs transition hover:from-[#7A26A1] hover:to-[#5C1F78] disabled:opacity-45"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>

            {/* Persistent Safety Disclaimer */}
            <p className="mt-2 text-center text-[11px] font-medium text-muted-plum">
              {locale.disclaimer}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

