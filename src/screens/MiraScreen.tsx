import { useEffect, useState } from 'react'
import { Loader2, Send, Sparkles } from 'lucide-react'
import { supabase } from '../lib/supabase'
import type { NavRoute } from '../types/nav'

interface MiraMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  created_at: string
}

interface MiraScreenProps {
  onNavigate: (route: NavRoute) => void
}

const SUGGESTED_PROMPTS = [
  'Why do I get period cramps?',
  'Iron-rich foods for periods',
  'What is a normal cycle length?',
  'When should I see a doctor?',
]

function buildMiraReply(input: string): string {
  const lower = input.toLowerCase()
  if (lower.includes('cramp') || lower.includes('pain')) {
    return 'Cramps happen when your uterus gently contracts to shed its lining. A warm heating pad, light stretching, hydration, and iron-rich meals often help. If pain is severe, sudden, or keeps you from daily activities, please consult a gynecologist.'
  }
  if (lower.includes('iron') || lower.includes('food') || lower.includes('diet')) {
    return 'Great question! Spinach (palak), lentils (dal), chickpeas, dates, jaggery, and pomegranate are wonderful sources of iron. Pair them with vitamin C (like lemon juice or oranges) to help your body absorb iron better.'
  }
  if (lower.includes('normal') || lower.includes('cycle length')) {
    return 'A typical menstrual cycle lasts between 21 and 35 days, with bleeding usually lasting 3 to 7 days. Every body is slightly different—tracking your start and end dates in the Track tab makes patterns much easier to notice!'
  }
  if (lower.includes('doctor') || lower.includes('urgent') || lower.includes('heavy')) {
    return 'Please consider seeing a doctor if you soak through a pad or tampon every hour, have bleeding lasting more than 7 days, experience fever, dizziness, fainting, or sudden sharp pelvic pain. You can explore specialists in the Connect tab anytime.'
  }
  return "I'm MIRA, your Sakhi Chakra wellness companion. Thank you for asking! For everyday cycle comfort, stay hydrated, rest when your body asks for it, and keep noting patterns in Track. Remember: I share general health education—not medical diagnoses—so always check with a qualified doctor for personal medical advice."
}

export function MiraScreen({ onNavigate }: MiraScreenProps) {
  const [userId, setUserId] = useState<string | null>(null)
  const [messages, setMessages] = useState<MiraMessage[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)

  useEffect(() => {
    let active = true
    async function loadMessages() {
      setLoading(true)
      const { data: authData } = await supabase.auth.getUser()
      if (!active) return
      setUserId(authData.user?.id ?? null)

      const { data } = await supabase
        .from('chat_messages')
        .select('id, role, content, created_at')
        .order('created_at', { ascending: true })
        .limit(50)

      if (!active) return
      if (data && data.length > 0) {
        setMessages(
          data.map((m) => ({
            id: m.id,
            role: m.role === 'user' ? 'user' : 'assistant',
            content: m.content,
            created_at: m.created_at,
          })),
        )
      } else {
        setMessages([
          {
            id: 'welcome-mira',
            role: 'assistant',
            content:
              "Hi, I'm MIRA 💜 Your AI health companion. Ask me anything about cycles, cramps, nutrition, or menstrual products in simple language.",
            created_at: new Date().toISOString(),
          },
        ])
      }
      setLoading(false)
    }

    void loadMessages()
    return () => {
      active = false
    }
  }, [])

  const handleSend = async (promptText?: string) => {
    const text = (promptText ?? input).trim()
    if (!text || sending) return

    setInput('')
    setSending(true)

    const userMsg: MiraMessage = {
      id: `local-u-${Date.now()}`,
      role: 'user',
      content: text,
      created_at: new Date().toISOString(),
    }
    const replyText = buildMiraReply(text)
    const assistantMsg: MiraMessage = {
      id: `local-a-${Date.now() + 1}`,
      role: 'assistant',
      content: replyText,
      created_at: new Date().toISOString(),
    }

    setMessages((prev) => [...prev, userMsg, assistantMsg])

    if (userId) {
      await supabase.from('chat_messages').insert([
        { user_id: userId, role: 'user', content: text },
        { user_id: userId, role: 'assistant', content: replyText },
      ])
    }

    setSending(false)
  }

  return (
    <div className="space-y-5">
      <section className="card-shadow flex flex-wrap items-center justify-between gap-4 rounded-[22px] border border-white/80 bg-gradient-to-r from-[#EDE9FE] via-[#F7F3FC] to-[#FCE7F3] p-5 sm:p-6">
        <div className="flex items-center gap-3.5">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-plum-primary text-white shadow-sm">
            <Sparkles className="h-6 w-6" />
          </span>
          <div>
            <h2 className="text-xl font-extrabold text-plum-dark">MIRA</h2>
            <p className="text-xs text-muted-plum sm:text-sm">
              Your AI health companion — Get answers in simple language
            </p>
          </div>
        </div>
        {!userId && !loading && (
          <button
            type="button"
            onClick={() => onNavigate('settings')}
            className="rounded-xl bg-white/85 px-3.5 py-2 text-xs font-semibold text-plum-primary hover:bg-white"
          >
            Sign in to sync chat history →
          </button>
        )}
      </section>

      <div className="card-shadow flex h-[540px] flex-col overflow-hidden rounded-[22px] border border-line-soft bg-white">
        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {loading ? (
            <div className="flex h-full items-center justify-center gap-2 text-xs text-muted-plum">
              <Loader2 className="h-4 w-4 animate-spin text-plum-primary" />
              Loading MIRA conversation...
            </div>
          ) : (
            messages.map((msg) => {
              const isUser = msg.role === 'user'
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      isUser
                        ? 'bg-plum-primary text-white'
                        : 'bg-card-lavender/75 text-plum-dark'
                    }`}
                  >
                    {!isUser && (
                      <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-plum-primary">
                        MIRA
                      </p>
                    )}
                    {msg.content}
                  </div>
                </div>
              )
            })
          )}
        </div>

        {/* Suggested prompts */}
        <div className="flex flex-wrap gap-2 border-t border-line-soft bg-lavender-bg/50 px-4 py-2.5">
          {SUGGESTED_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => void handleSend(prompt)}
              className="rounded-full border border-line-soft bg-white px-3 py-1 text-[11px] font-semibold text-plum-primary transition hover:bg-card-lavender"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault()
            void handleSend()
          }}
          className="flex items-center gap-2 border-t border-line-soft bg-white p-3"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask MIRA about your cycle, symptoms, or nutrition..."
            className="flex-1 rounded-xl border border-line-soft bg-lavender-bg/50 px-4 py-2.5 text-sm text-plum-dark outline-none focus:border-plum-primary focus:ring-2 focus:ring-plum-primary/15"
          />
          <button
            type="submit"
            disabled={!input.trim() || sending}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-plum-primary text-white transition hover:bg-plum-hover disabled:opacity-50"
            aria-label="Send message to MIRA"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  )
}
