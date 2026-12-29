export type KnowledgeCategory =
  | 'anatomy'
  | 'phases'
  | 'cycle_faq'
  | 'health_impact'
  | 'hygiene_products'
  | 'doctor_flags'

export interface KnowledgeEntry {
  id: string
  title: string
  source: string
  fileName: string
  category: KnowledgeCategory
  keywords: string[]
  summary: string
}

export interface KnowledgeMatch {
  entry: KnowledgeEntry
  score: number
}

export const MIRA_KNOWLEDGE_BASE: KnowledgeEntry[] = [
  // --- An introduction to female reproductive system.docx ---
  {
    id: 'anatomy-pituitary',
    title: 'Pituitary gland',
    source: 'An introduction to female reproductive system',
    fileName: 'An introduction to female reproductive system.docx',
    category: 'anatomy',
    keywords: [
      'pituitary',
      'master gland',
      'growth hormone',
      'gh',
      'brain gland',
      'chemical messenger',
      'hormones',
    ],
    summary:
      'The pituitary gland (also called the "master gland") is a pea-sized gland at the base of the brain. It secretes hormones—chemical messengers such as growth hormone (GH)—that guide growth from infancy through adolescence and adulthood, and control how target organs like the ovaries function.',
  },
  {
    id: 'anatomy-uterus',
    title: 'Uterus and endometrium',
    source: 'An introduction to female reproductive system',
    fileName: 'An introduction to female reproductive system.docx',
    category: 'anatomy',
    keywords: [
      'uterus',
      'womb',
      'endometrium',
      'uterine lining',
      'lining',
      'inner lining',
    ],
    summary:
      'The uterus (womb) is an inverted pear-shaped organ in the lower abdomen that holds and nourishes a baby during pregnancy. Every month it develops a soft, thick lining rich in blood vessels called the endometrium; if no pregnancy occurs, this lining is shed during your period and rebuilt for the next cycle.',
  },
  {
    id: 'anatomy-vagina',
    title: 'Vagina',
    source: 'An introduction to female reproductive system',
    fileName: 'An introduction to female reproductive system.docx',
    category: 'anatomy',
    keywords: ['vagina', 'birth canal', 'vaginal'],
    summary:
      'The vagina (also called the birth canal) is a tube-shaped organ with one end leading to the uterus and the other leading out of the body between the legs.',
  },
  {
    id: 'anatomy-cervix',
    title: 'Cervix and cervical mucus',
    source: 'An introduction to female reproductive system',
    fileName: 'An introduction to female reproductive system.docx',
    category: 'anatomy',
    keywords: [
      'cervix',
      'cervical',
      'cervical mucus',
      'discharge',
      'vaginal mucus',
      'mucus',
    ],
    summary:
      'The cervix is the lower end of the uterus that opens into the vagina. It secretes cervical mucus to keep the vaginal walls moist, and during menstruation it stretches slightly open to allow the endometrium to be shed. A few days before ovulation, mucus typically becomes clearer and more slippery.',
  },
  {
    id: 'anatomy-ovaries',
    title: 'Ovaries and ovulation',
    source: 'An introduction to female reproductive system',
    fileName: 'An introduction to female reproductive system.docx',
    category: 'anatomy',
    keywords: ['ovary', 'ovaries', 'egg cell', 'almond', 'egg release'],
    summary:
      'The ovaries are a pair of almond-shaped organs on either side of the uterus containing thousands of immature egg cells from birth. Once sexually mature, one egg develops and is released from an ovary each month in a process called ovulation.',
  },
  {
    id: 'anatomy-fallopian',
    title: 'Fallopian tubes, fimbriae, and fertilization',
    source: 'An introduction to female reproductive system',
    fileName: 'An introduction to female reproductive system.docx',
    category: 'anatomy',
    keywords: [
      'fallopian',
      'fallopian tube',
      'fallopian tubes',
      'fimbriae',
      'cilia',
      'fertilization',
      'fertilized',
      'sperm',
    ],
    summary:
      'The fallopian tubes are two narrow tubes stretching from near the ovaries to the uterus. Their ovarian ends have finger-like projections (fimbriae) covered in tiny hairs (cilia) that sweep the released egg inside. Fertilization—when sperm unites with an egg cell—generally takes place inside the fallopian tube.',
  },

  // --- Phases of Menstrual cycle.pdf ---
  {
    id: 'phases-overview',
    title: 'Four phases of the menstrual cycle',
    source: 'Phases of Menstrual cycle',
    fileName: 'Phases of Menstrual cycle.pdf',
    category: 'phases',
    keywords: [
      'four phases',
      '4 phases',
      'phases of menstrual cycle',
      'cycle phases',
      'stages of cycle',
      'phases',
    ],
    summary:
      'Counting Day 1 as the first day of menstrual bleeding (for an average 28-day cycle), the cycle has four main phases: (1) Menstrual phase (days 1–5), (2) Follicular phase (days 1–13), (3) Ovulation phase (day 14), and (4) Luteal phase (days 15–28).',
  },
  {
    id: 'phases-menstrual',
    title: 'Menstrual phase (days 1–5)',
    source: 'Phases of Menstrual cycle',
    fileName: 'Phases of Menstrual cycle.pdf',
    category: 'phases',
    keywords: [
      'menstrual phase',
      'day 1 to 5',
      'blood loss',
      'how much blood',
      'normal flow',
      '10 ml',
      '80 ml',
      'menstrual fluid',
      'cramps',
    ],
    summary:
      'The menstrual phase lasts roughly from Day 1 to Day 5. The uterus sheds its inner lining of soft tissue and blood vessels as menstrual fluid. Blood loss of 10 ml to 80 ml is considered normal, and abdominal cramps occur as uterine and abdominal muscles contract to expel the fluid.',
  },
  {
    id: 'phases-follicular',
    title: 'Follicular phase (days 1–13)',
    source: 'Phases of Menstrual cycle',
    fileName: 'Phases of Menstrual cycle.pdf',
    category: 'phases',
    keywords: ['follicular', 'follicular phase', 'follicle', 'day 1 to 13', 'mature egg'],
    summary:
      'The follicular phase begins on Day 1 of menstruation and runs through Day 13. The pituitary gland secretes a hormone that stimulates ovarian egg cells to grow; one matures inside a sac-like follicle over 13 days while releasing a hormone that develops the uterine lining (endometrium).',
  },
  {
    id: 'phases-ovulation',
    title: 'Ovulation phase (around day 14)',
    source: 'Phases of Menstrual cycle',
    fileName: 'Phases of Menstrual cycle.pdf',
    category: 'phases',
    keywords: [
      'ovulation',
      'ovulate',
      'day 14',
      'fertile',
      'fertile window',
      'most likely to get pregnant',
      'conceiving',
      'conceive',
      'pregnancy chance',
    ],
    summary:
      'Around Day 14 of a 28-day cycle, a pituitary hormone triggers the ovary to release a mature egg, swept into the fallopian tube by the cilia of the fimbriae. Pregnancy is most likely during the three days before and up to the day of ovulation; signs can include clearer, slippery discharge and mild one-sided pelvic cramping.',
  },
  {
    id: 'phases-luteal',
    title: 'Luteal phase (days 15–28)',
    source: 'Phases of Menstrual cycle',
    fileName: 'Phases of Menstrual cycle.pdf',
    category: 'phases',
    keywords: ['luteal', 'luteal phase', 'day 15 to 28', '24 hours', 'after ovulation', 'disintegrates'],
    summary:
      'The luteal phase starts on Day 15 and lasts until the cycle ends. A released egg stays in the fallopian tube for about 24 hours; if not fertilized by sperm within that window, it disintegrates. As the hormone maintaining the endometrium is used up, the next menstrual phase begins.',
  },

  // --- fact-sheet-menstrual-cycle.pdf (Office on Women's Health) ---
  {
    id: 'faq-what-is-period',
    title: 'Typical menstrual cycle length & hormones',
    source: 'Top Questions About Your Menstrual Cycle (OWH Fact Sheet)',
    fileName: 'fact-sheet-menstrual-cycle.pdf',
    category: 'cycle_faq',
    keywords: [
      'what is menstruation',
      'what is a period',
      'typical cycle',
      'normal cycle',
      'cycle length',
      'how long is a cycle',
      'estrogen',
      'progesterone',
    ],
    summary:
      'Menstruation is monthly bleeding triggered when falling estrogen and progesterone levels signal the uterus to discard its built-up lining. Cycle length is counted from the first day of one period to the first day of the next; 28 days is typical, though healthy cycles vary from person to person and month to month.',
  },
  {
    id: 'faq-pms',
    title: 'Premenstrual syndrome (PMS) & mood',
    source: 'Top Questions About Your Menstrual Cycle (OWH Fact Sheet)',
    fileName: 'fact-sheet-menstrual-cycle.pdf',
    category: 'cycle_faq',
    keywords: ['pms', 'pmdd', 'premenstrual', 'mood swing', 'before period', 'bloating', 'irritability'],
    summary:
      'More than 90% of women report premenstrual syndrome (PMS) symptoms in the days after ovulation and before a period starts. People with a history of depression are more likely to experience PMS or PMDD, and depressive symptoms may worsen right before bleeding.',
  },
  {
    id: 'doctor-red-flags',
    title: 'When to see a doctor about a period problem',
    source: 'Top Questions About Your Menstrual Cycle (OWH Fact Sheet)',
    fileName: 'fact-sheet-menstrual-cycle.pdf',
    category: 'doctor_flags',
    keywords: [
      'when to see a doctor',
      'see a doctor',
      'period problem',
      'irregular period',
      'irregular periods',
      'missed period',
      'three months',
      '24 days',
      '38 days',
      '8 days',
      'blood clot',
      'blood clots',
      'quarter',
      'soaking',
      'every hour',
      'spotting',
      'bleeding after sex',
      'bleeding after menopause',
      'migraine',
      'chest pain',
      'trouble breathing',
    ],
    summary:
      'See a doctor if you go 3+ months without a period (and are not pregnant, breastfeeding, or in perimenopause/menopause); have cycles more often than every 24 days, less often than every 38 days, or bleeding longer than 8 days; soak 1+ pad or tampon every 1–2 hours; pass clots larger than a quarter; develop a sudden fever after tampon use; feel dizzy, lightheaded, weak, or have chest pain/trouble breathing; have pain preventing daily activities or not improving with OTC medicine; experience migraines worsening around periods; or have spotting between periods, bleeding after sex, or bleeding after menopause.',
  },
  {
    id: 'health-anemia',
    title: 'Heavy bleeding and iron-deficiency anemia',
    source: 'Top Questions About Your Menstrual Cycle (OWH Fact Sheet)',
    fileName: 'fact-sheet-menstrual-cycle.pdf',
    category: 'health_impact',
    keywords: ['anemia', 'anaemia', 'iron deficiency', 'iron', 'pale', 'weak', 'tired', 'fatigue', 'oxygen'],
    summary:
      'Heavy menstrual bleeding is the most common cause of iron-deficiency anemia in women of childbearing age. Without enough iron, blood cannot carry sufficient oxygen throughout the body, which can make you look pale or feel tired and weak.',
  },
  {
    id: 'health-conditions',
    title: 'Health conditions affected by your cycle',
    source: 'Top Questions About Your Menstrual Cycle (OWH Fact Sheet)',
    fileName: 'fact-sheet-menstrual-cycle.pdf',
    category: 'health_impact',
    keywords: [
      'asthma',
      'depression',
      'diabetes',
      'type 2 diabetes',
      '40 days',
      'ibs',
      'irritable bowel',
      'pcos',
      'endometriosis',
      'polycystic',
      'obesity',
      'underweight',
      'fertility',
      'problems getting pregnant',
    ],
    summary:
      'Changing hormone levels can worsen or interact with health conditions: asthma may flare during parts of your cycle; depression/PMDD can intensify before periods; IBS cramping, bloating, and gas may worsen right before bleeding; irregular cycles longer than 40 days carry higher risk for type 2 diabetes; and PCOS, endometriosis, or being underweight/obese can cause irregular periods and make getting pregnant harder.',
  },

  // --- Menstrual_Hygiene_Materials_Evidence_Based_Article.pdf (UNICEF 2019) ---
  {
    id: 'products-cloth',
    title: 'Menstrual cloth',
    source: 'Menstrual Hygiene Materials (UNICEF 2019 Summary)',
    fileName: 'Menstrual_Hygiene_Materials_Evidence_Based_Article.pdf',
    category: 'hygiene_products',
    keywords: ['cloth', 'menstrual cloth', 'cotton cloth', 'fabric', 'wash and dry'],
    summary:
      'Menstrual cloth (often cotton) is an inexpensive, locally available, reusable external material. Safe use depends on soap, clean water, and a private place to wash and dry thoroughly—damp or unclean cloth can raise irritation and infection risk. UNICEF notes approximate reuse of up to ~1 year.',
  },
  {
    id: 'products-reusable-pad',
    title: 'Reusable sanitary pads',
    source: 'Menstrual Hygiene Materials (UNICEF 2019 Summary)',
    fileName: 'Menstrual_Hygiene_Materials_Evidence_Based_Article.pdf',
    category: 'hygiene_products',
    keywords: ['reusable pad', 'reusable pads', 'washable pad', 'cloth pad', 'snaps', 'wings'],
    summary:
      'Reusable sanitary pads are shaped absorbent products worn in underwear (often fastened with snaps or wings). They reduce solid waste and have an approximate ~1-year service life in UNICEF’s 2019 guide, but require upfront purchase, laundry supplies, clean water, and private drying space.',
  },
  {
    id: 'products-disposable-pad',
    title: 'Disposable sanitary pads',
    source: 'Menstrual Hygiene Materials (UNICEF 2019 Summary)',
    fileName: 'Menstrual_Hygiene_Materials_Evidence_Based_Article.pdf',
    category: 'hygiene_products',
    keywords: ['disposable pad', 'disposable pads', 'sanitary pad', 'sanitary napkin', 'biodegradable', 'flush pad'],
    summary:
      'Disposable pads are familiar single-use external products, convenient where washing and drying reusables is hard. UNICEF advises a maximum wear time of 8 hours (change sooner based on flow and comfort). Always dispose of used pads in bins—never flush them down toilets—and review biodegradable claims critically.',
  },
  {
    id: 'products-tampon',
    title: 'Tampons & toxic shock syndrome (TSS)',
    source: 'Menstrual Hygiene Materials (UNICEF 2019 Summary)',
    fileName: 'Menstrual_Hygiene_Materials_Evidence_Based_Article.pdf',
    category: 'hygiene_products',
    keywords: ['tampon', 'tampons', 'tss', 'toxic shock', 'absorbency', 'flush tampon'],
    summary:
      'Tampons are single-use cotton/rayon products inserted vaginally. UNICEF recommends using the lowest absorbency needed and a maximum of 8 hours of wear to reduce the risk of toxic shock syndrome (TSS), a rare but serious condition. Never flush tampons.',
  },
  {
    id: 'products-cup',
    title: 'Menstrual cups',
    source: 'Menstrual Hygiene Materials (UNICEF 2019 Summary)',
    fileName: 'Menstrual_Hygiene_Materials_Evidence_Based_Article.pdf',
    category: 'hygiene_products',
    keywords: ['menstrual cup', 'menstrual cups', 'cup', 'silicone', 'boil cup', 'sterilize', '6-12 hours'],
    summary:
      'Menstrual cups are flexible, usually medical-grade silicone devices inserted to collect rather than absorb blood. Typical emptying intervals are 6–12 hours depending on flow, with boiling for 5–10 minutes after each cycle. They have a higher upfront cost but can last ~5–10 years and generate minimal waste.',
  },
  {
    id: 'products-choosing-cost',
    title: 'Choosing menstrual products, hygiene & costs',
    source: 'Menstrual Hygiene Materials (UNICEF 2019 Summary)',
    fileName: 'Menstrual_Hygiene_Materials_Evidence_Based_Article.pdf',
    category: 'hygiene_products',
    keywords: [
      'choose product',
      'best product',
      'compare products',
      'menstrual hygiene',
      'disposal',
      'hygiene',
      'cost',
      'price',
      'unicef',
      'product option',
    ],
    summary:
      'No single menstrual product suits everyone—choose based on comfort, access to water/soap/private drying (for reusables and cups) or waste bins (for disposables/tampons), and total cycle cost. Historical 2019 UNICEF reference ranges were ~US$0.10–0.30/pad, US$0.20–0.30/tampon, US$1.50–3/reusable pad, and US$10–40/cup. Wash hands before and after handling products, never reuse damp materials, and never flush pads or tampons.',
  },
]

const STOP_WORDS = new Set([
  'a',
  'an',
  'the',
  'is',
  'are',
  'was',
  'were',
  'what',
  'whats',
  'when',
  'where',
  'why',
  'how',
  'who',
  'do',
  'does',
  'did',
  'can',
  'could',
  'should',
  'would',
  'to',
  'of',
  'in',
  'on',
  'for',
  'with',
  'about',
  'my',
  'me',
  'i',
  'you',
  'your',
  'it',
  'this',
  'that',
  'and',
  'or',
  'tell',
  'explain',
  'know',
  'help',
  'please',
  'during',
  'difference',
  'between',
])

function tokenMatches(queryToken: string, targetToken: string): boolean {
  if (queryToken === targetToken) return true
  if (queryToken.length >= 4 && targetToken.length >= 4) {
    // Simple prefix match to handle plurals/gerunds (e.g., ovulating <-> ovulation, cramps <-> cramp)
    const minPrefix = Math.min(5, queryToken.length, targetToken.length)
    return queryToken.slice(0, minPrefix) === targetToken.slice(0, minPrefix)
  }
  return false
}

export function searchKnowledgeBaseTop(
  query: string,
  topK = 2,
): KnowledgeMatch[] {
  const normalized = query
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  if (!normalized) return []

  const queryTokens = normalized
    .split(' ')
    .filter((token) => token.length > 2 && !STOP_WORDS.has(token))

  const matches: KnowledgeMatch[] = []

  for (const entry of MIRA_KNOWLEDGE_BASE) {
    let score = 0

    for (const kw of entry.keywords) {
      const kwClean = kw.toLowerCase()
      if (kwClean.includes(' ')) {
        if (normalized.includes(kwClean)) {
          score += 5
        } else {
          const kwParts = kwClean
            .split(' ')
            .filter((part) => part.length > 2 && !STOP_WORDS.has(part))
          const matchedParts = kwParts.filter((part) =>
            queryTokens.some((qt) => tokenMatches(qt, part)),
          )
          if (kwParts.length > 0 && matchedParts.length === kwParts.length) {
            score += 4
          } else if (matchedParts.length > 0) {
            score += matchedParts.length * 1.5
          }
        }
      } else if (
        queryTokens.some((qt) => tokenMatches(qt, kwClean)) ||
        (kwClean.length >= 4 && normalized.includes(kwClean))
      ) {
        score += 3
      }
    }

    const titleTokens = entry.title
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, ' ')
      .split(/\s+/)
      .filter((t) => t.length > 2 && !STOP_WORDS.has(t))

    for (const qt of queryTokens) {
      if (titleTokens.some((tt) => tokenMatches(qt, tt))) {
        score += 1.5
      }
    }

    if (score >= 3) {
      matches.push({ entry, score })
    }
  }

  return matches.sort((a, b) => b.score - a.score).slice(0, topK)
}

export function searchKnowledgeBase(query: string): KnowledgeEntry | null {
  return searchKnowledgeBaseTop(query, 1)[0]?.entry ?? null
}
