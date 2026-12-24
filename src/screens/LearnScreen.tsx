import { useState } from 'react'
import { BookOpen, Heart, Sparkles, X } from 'lucide-react'

interface Article {
  id: string
  category: string
  badgeBg: string
  cardBg: string
  title: string
  summary: string
  readTime: string
  body: string[]
}

const ARTICLES: Article[] = [
  {
    id: 'iron-nutrition',
    category: 'Nutrition',
    badgeBg: 'bg-white/85 text-orange-700',
    cardBg: 'bg-card-peach',
    title: 'Eat iron-rich foods during your cycle',
    summary:
      'Spinach, lentils, chickpeas, and pomegranate help restore iron levels and ease menstrual fatigue.',
    readTime: '3 min read',
    body: [
      'Menstrual bleeding naturally lowers your body’s iron stores, which can leave you feeling tired, dizzy, or unfocused.',
      'Pair plant-based iron (palak/spinach, dal, rajma, chana, jaggery, and dates) with vitamin C foods like amla, lemon juice, or oranges so your body absorbs more iron.',
      'Warm, cooked meals such as khichdi with greens or spiced lentil soup are gentle on digestion when cramps feel heavy.',
    ],
  },
  {
    id: 'cycle-phases',
    category: 'Cycle Basics',
    badgeBg: 'bg-white/85 text-pink-700',
    cardBg: 'bg-card-pink',
    title: 'Understanding the 4 phases of your cycle',
    summary:
      'From menstrual rest to follicular energy, ovulation, and the calm luteal wind-down.',
    readTime: '4 min read',
    body: [
      'Menstrual Phase (Days 1–5): Hormone levels are low and your uterine lining sheds. Gentle walks, warmth, and hydration help.',
      'Follicular Phase (Days 6–13): Estrogen rises steadily, often boosting mood, focus, and physical energy.',
      'Ovulation (around Day 14): A mature egg is released. You may notice clearer energy and mild one-sided twinges.',
      'Luteal Phase (Days 15–28): Progesterone prepares the body. Cravings, bloating, or irritability are common—prioritize sleep and steady meals.',
    ],
  },
  {
    id: 'cramp-relief',
    category: 'Symptom Relief',
    badgeBg: 'bg-white/85 text-emerald-700',
    cardBg: 'bg-card-mint',
    title: 'Gentle, practical ways to ease period cramps',
    summary:
      'Heat therapy, light stretching, hydration, and when pain warrants a doctor’s check-in.',
    readTime: '3 min read',
    body: [
      'Apply a warm heating pad or hot-water bottle to your lower abdomen for 15–20 minutes to relax uterine muscles.',
      'Gentle yoga stretches (child’s pose, cat-cow, or butterfly) and short walks stimulate circulation and natural endorphins.',
      'Always seek medical care if cramps prevent you from attending school/work, worsen suddenly, or come with fever or very heavy bleeding.',
    ],
  },
  {
    id: 'pcos-basics',
    category: 'Hormonal Health',
    badgeBg: 'bg-white/85 text-plum-primary',
    cardBg: 'bg-card-lavender',
    title: 'PCOS 101: Signs worth tracking',
    summary:
      'Irregular cycles, persistent acne, or unexplained fatigue are easier to discuss when logged over time.',
    readTime: '4 min read',
    body: [
      'Polycystic Ovary Syndrome (PCOS) affects roughly 1 in 10 women of reproductive age and looks different for everyone.',
      'Keeping a simple record of your cycle start/end dates, energy levels, and skin or mood changes helps your gynecologist spot patterns quickly.',
      'Balanced meals, regular movement, quality sleep, and personalized medical care all play important roles.',
    ],
  },
  {
    id: 'hygiene-myths',
    category: 'Hygiene',
    badgeBg: 'bg-white/85 text-sky-700',
    cardBg: 'bg-card-blue',
    title: 'Period hygiene myths vs. facts',
    summary:
      'Simple, science-backed guidance on changing products, washing, and staying comfortable.',
    readTime: '2 min read',
    body: [
      'Change disposable pads every 4–6 hours (and tampons every 4–8 hours) to stay fresh and lower irritation or infection risk.',
      'Wash externally with plain lukewarm water—scented soaps and douching can disrupt natural balance.',
      'It is completely safe to bathe, exercise, wash your hair, and eat your favorite healthy foods during your period.',
    ],
  },
]

export function LearnScreen() {
  const [selected, setSelected] = useState<Article | null>(null)

  return (
    <div className="space-y-6">
      <section className="card-shadow flex flex-col gap-4 rounded-[22px] border border-white/80 bg-gradient-to-r from-[#FCE7F3] via-[#F7F3FC] to-[#EDE9FE] p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-2.5 py-0.5 text-[11px] font-bold text-pink-700">
            <BookOpen className="h-3.5 w-3.5" />
            Health Education
          </span>
          <h2 className="mt-2 text-xl font-extrabold text-plum-dark sm:text-2xl">
            Understand your body better
          </h2>
          <p className="mt-1 max-w-xl text-xs text-muted-plum sm:text-sm">
            Clear, compassionate guides written in everyday language—free from
            jargon and myths.
          </p>
        </div>
        <img
          src="/images/wellness-bowl.jpg"
          alt="Nutritious iron-rich bowl"
          className="h-24 w-24 shrink-0 rounded-2xl object-cover ring-2 ring-white/80"
        />
      </section>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {ARTICLES.map((article) => (
          <article
            key={article.id}
            className={`card-shadow flex flex-col justify-between rounded-[20px] border border-white/70 ${article.cardBg} p-5 transition hover:-translate-y-0.5`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${article.badgeBg}`}
                >
                  {article.category}
                </span>
                <span className="text-[11px] font-medium text-plum-dark/60">
                  {article.readTime}
                </span>
              </div>

              <h3 className="mt-3 text-base font-bold text-plum-dark">
                {article.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-plum-dark/75">
                {article.summary}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSelected(article)}
              className="mt-4 inline-flex w-fit items-center gap-1.5 text-xs font-bold text-plum-primary hover:underline"
            >
              Read Guide →
            </button>
          </article>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-plum-dark/40 p-4 backdrop-blur-[2px]">
          <div className="card-shadow max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-[24px] border border-line-soft bg-white p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-card-lavender px-2.5 py-0.5 text-[11px] font-bold text-plum-primary">
                  <Sparkles className="h-3 w-3" />
                  {selected.category}
                </span>
                <h3 className="mt-2 text-xl font-extrabold text-plum-dark">
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close guide"
                className="rounded-xl p-1.5 text-muted-plum hover:bg-lavender-bg"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-plum-dark/85">
              {selected.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between rounded-2xl bg-lavender-bg px-4 py-3 text-xs text-muted-plum">
              <span className="inline-flex items-center gap-1.5">
                <Heart className="h-3.5 w-3.5 text-pink-500" />
                Educational only — not a medical diagnosis.
              </span>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="font-bold text-plum-primary hover:underline"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
