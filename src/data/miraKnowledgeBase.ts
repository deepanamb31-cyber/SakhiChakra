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
  category: KnowledgeCategory
  keywords: string[]
  summary: string
}

export const MIRA_KNOWLEDGE_BASE: KnowledgeEntry[] = [
  // --- An introduction to female reproductive system.docx ---
  {
    id: 'anatomy-pituitary',
    title: 'Pituitary gland',
    source: 'An introduction to female reproductive system',
    category: 'anatomy',
    keywords: [
      'pituitary',
      'master gland',
      'growth hormone',
      'gh',
      'brain gland',
      'chemical messenger',
    ],
    summary:
      'The pituitary gland (often called the "master gland") is a pea-sized gland at the base of the brain. It secretes hormones—chemical messengers such as growth hormone (GH)—that guide growth, puberty, and control how target organs like the ovaries function.',
  },
  {
    id: 'anatomy-uterus',
    title: 'Uterus and endometrium',
    source: 'An introduction to female reproductive system',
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
      'The uterus (womb) is an inverted pear-shaped organ in the lower abdomen that holds and nourishes a baby during pregnancy. Every month it builds a soft, thick lining rich in blood vessels called the endometrium; if no pregnancy occurs, this lining is shed during your period and rebuilt next cycle.',
  },
  {
    id: 'anatomy-vagina',
    title: 'Vagina',
    source: 'An introduction to female reproductive system',
    category: 'anatomy',
    keywords: ['vagina', 'birth canal', 'vaginal'],
    summary:
      'The vagina (also called the birth canal) is a tube-shaped organ connecting the lower end of the uterus to the outside of the body.',
  },
  {
    id: 'anatomy-cervix',
    title: 'Cervix and cervical mucus',
    source: 'An introduction to female reproductive system',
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
      'The cervix is the lower end of the uterus that opens into the vagina. It produces cervical mucus to keep the vaginal walls moist, and during menstruation it stretches slightly open so the endometrium can be shed. A few days before ovulation, cervical mucus often becomes clearer and more slippery.',
  },
  {
    id: 'anatomy-ovaries',
    title: 'Ovaries and ovulation',
    source: 'An introduction to female reproductive system',
    category: 'anatomy',
    keywords: ['ovary', 'ovaries', 'egg cell', 'almond', 'egg release'],
    summary:
      'The ovaries are a pair of almond-shaped organs on either side of the uterus that contain thousands of immature egg cells from birth. Once sexually mature, usually one egg develops and is released each month during ovulation.',
  },
  {
    id: 'anatomy-fallopian',
    title: 'Fallopian tubes, fimbriae, and fertilization',
    source: 'An introduction to female reproductive system',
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
      'The fallopian tubes are two narrow tubes stretching from near the ovaries to the uterus. Their ovarian ends have finger-like projections (fimbriae) covered in tiny hairs (cilia) that sweep the released egg inside. Fertilization—when sperm unites with the egg—generally happens inside the fallopian tube.',
  },

  // --- Phases of Menstrual cycle.pdf ---
  {
    id: 'phases-overview',
    title: 'Four phases of the menstrual cycle',
    source: 'Phases of Menstrual Cycle',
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
      'Counting Day 1 as the first day of bleeding (assuming a typical 28-day cycle), the menstrual cycle has four phases: (1) Menstrual phase (days 1–5), (2) Follicular phase (days 1–13), (3) Ovulation phase (around day 14), and (4) Luteal phase (days 15–28).',
  },
  {
    id: 'phases-menstrual',
    title: 'Menstrual phase (days 1–5)',
    source: 'Phases of Menstrual Cycle',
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
    ],
    summary:
      'The menstrual phase lasts roughly from Day 1 to Day 5. The uterus sheds its inner lining of soft tissue and blood vessels as menstrual fluid. Total blood loss of 10 ml to 80 ml is considered normal, and mild abdominal cramps can occur as uterine and abdominal muscles contract to help expel the fluid.',
  },
  {
    id: 'phases-follicular',
    title: 'Follicular phase (days 1–13)',
    source: 'Phases of Menstrual Cycle',
    category: 'phases',
    keywords: ['follicular', 'follicular phase', 'follicle', 'day 1 to 13', 'mature egg'],
    summary:
      'The follicular phase overlaps with menstruation (Days 1–13 in a 28-day cycle). The pituitary gland releases a hormone that helps egg cells in the ovaries grow; one matures inside a sac called a follicle while releasing a hormone that rebuilds the uterine lining (endometrium).',
  },
  {
    id: 'phases-ovulation',
    title: 'Ovulation phase (around day 14)',
    source: 'Phases of Menstrual Cycle & Office on Women’s Health',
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
    ],
    summary:
      'Around Day 14 of a 28-day cycle, a hormone signal from the pituitary gland prompts an ovary to release a mature egg, which is swept into the fallopian tube by fimbriae and cilia. Pregnancy is most likely during the three days before and up to the day of ovulation. Signs can include slippery, clear cervical mucus and mild one-sided pelvic cramping.',
  },
  {
    id: 'phases-luteal',
    title: 'Luteal phase (days 15–28)',
    source: 'Phases of Menstrual Cycle',
    category: 'phases',
    keywords: ['luteal', 'luteal phase', 'day 15 to 28', '24 hours', 'after ovulation'],
    summary:
      'The luteal phase runs from Day 15 to the end of the cycle. A released egg stays in the fallopian tube for about 24 hours; if not fertilized by sperm, it disintegrates. As hormone levels that maintain the endometrium fall toward the end of the cycle, the next menstrual phase begins.',
  },

  // --- fact-sheet-menstrual-cycle.pdf (Office on Women's Health) ---
  {
    id: 'faq-what-is-period',
    title: 'What menstruation is and cycle length',
    source: 'Office on Women’s Health Fact Sheet',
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
      'Menstruation (your period) is monthly bleeding triggered when estrogen and progesterone drop after no pregnancy occurs, causing the uterus to shed its built-up lining. A cycle is counted from Day 1 of one period to Day 1 of the next; 28 days is typical, though healthy cycles vary from person to person and month to month.',
  },
  {
    id: 'faq-pms',
    title: 'Premenstrual syndrome (PMS)',
    source: 'Office on Women’s Health Fact Sheet',
    category: 'cycle_faq',
    keywords: ['pms', 'pmdd', 'premenstrual', 'mood swing', 'before period', 'bloating'],
    summary:
      'More than 90% of women report premenstrual syndrome (PMS) symptoms in the days after ovulation and before a period starts. People with a history of depression have a higher likelihood of PMS or PMDD, and symptoms can worsen right before menstruation.',
  },
  {
    id: 'doctor-red-flags',
    title: 'When to see a doctor about a period problem',
    source: 'Office on Women’s Health Fact Sheet',
    category: 'doctor_flags',
    keywords: [
      'when to see a doctor',
      'see a doctor',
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
    ],
    summary:
      'See a doctor if you miss periods for 3+ months (when not pregnant, breastfeeding, or in perimenopause/menopause); have cycles shorter than 24 days, longer than 38 days, or bleeding longer than 8 days; soak through 1+ pad or tampon every 1–2 hours; pass clots larger than a quarter; develop a sudden fever after using tampons; feel dizzy, weak, or have chest pain/trouble breathing; experience pain that misses daily life or resists OTC pain relief; have migraines worsening around periods; or have spotting between periods, bleeding after sex, or bleeding after menopause.',
  },
  {
    id: 'health-anemia',
    title: 'Heavy bleeding and iron-deficiency anemia',
    source: 'Office on Women’s Health Fact Sheet',
    category: 'health_impact',
    keywords: ['anemia', 'anaemia', 'iron deficiency', 'pale', 'weak', 'tired', 'fatigue', 'oxygen'],
    summary:
      'Heavy menstrual bleeding is the most common cause of iron-deficiency anemia in women of childbearing age. Low iron prevents blood from carrying enough oxygen, which can cause fatigue, weakness, or paleness. Pair iron-rich foods with medical advice if you feel persistently exhausted.',
  },
  {
    id: 'health-conditions',
    title: 'Health conditions linked to the menstrual cycle',
    source: 'Office on Women’s Health Fact Sheet',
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
      'Hormonal changes across your cycle can interact with several health conditions: asthma symptoms may flare at certain phases; depression/PMDD can worsen before a period; IBS cramping, bloating, and gas often intensify right before bleeding; irregular cycles longer than 40 days are linked to higher risk of type 2 diabetes; and PCOS, endometriosis, or being underweight/obese can cause irregular cycles and affect fertility.',
  },

  // --- Menstrual_Hygiene_Materials_Evidence_Based_Article.pdf (UNICEF 2019) ---
  {
    id: 'products-cloth',
    title: 'Menstrual cloth',
    source: 'UNICEF Guide to Menstrual Hygiene Materials (2019 summary)',
    category: 'hygiene_products',
    keywords: ['cloth', 'menstrual cloth', 'cotton cloth', 'fabric'],
    summary:
      'Menstrual cloth is an inexpensive, locally available, reusable absorbent fabric (often cotton) worn in underwear. It works safely only with soap, clean water, and a private place to wash and dry it completely—damp or unclean cloth can raise irritation and infection risk. Approximate reuse guidance is up to ~1 year.',
  },
  {
    id: 'products-reusable-pad',
    title: 'Reusable sanitary pads',
    source: 'UNICEF Guide to Menstrual Hygiene Materials (2019 summary)',
    category: 'hygiene_products',
    keywords: ['reusable pad', 'reusable pads', 'washable pad', 'cloth pad'],
    summary:
      'Reusable sanitary pads are shaped absorbent pads fastened in underwear (often with snaps/wings). They reduce single-use waste and last about ~1 year according to UNICEF’s 2019 guide, but need upfront cost, clean water, soap, and private drying space. Never wear damp reusable pads.',
  },
  {
    id: 'products-disposable-pad',
    title: 'Disposable sanitary pads',
    source: 'UNICEF Guide to Menstrual Hygiene Materials (2019 summary)',
    category: 'hygiene_products',
    keywords: ['disposable pad', 'disposable pads', 'sanitary pad', 'sanitary napkin', 'pad wear', 'flush pad'],
    summary:
      'Disposable pads are convenient single-use external products, especially helpful where washing/drying space is limited. UNICEF notes a maximum wear time of 8 hours (change sooner based on flow and comfort). Always dispose of used pads in a bin—never flush them down toilets—and check biodegradability claims carefully.',
  },
  {
    id: 'products-tampon',
    title: 'Tampons and toxic shock syndrome (TSS)',
    source: 'UNICEF Guide to Menstrual Hygiene Materials (2019 summary)',
    category: 'hygiene_products',
    keywords: ['tampon', 'tampons', 'tss', 'toxic shock', 'absorbency', 'flush tampon'],
    summary:
      'Tampons are single-use cotton and/or rayon products inserted vaginally. Use the lowest absorbency needed and wear for no longer than 8 hours to reduce the risk of toxic shock syndrome (TSS), a rare but serious condition. Never flush tampons; seek urgent care if you develop a sudden fever and feel ill while using one.',
  },
  {
    id: 'products-cup',
    title: 'Menstrual cups',
    source: 'UNICEF Guide to Menstrual Hygiene Materials (2019 summary)',
    category: 'hygiene_products',
    keywords: ['menstrual cup', 'menstrual cups', 'cup', 'silicone', 'boil cup', 'sterilize'],
    summary:
      'Menstrual cups are flexible, usually medical-grade silicone devices inserted to collect rather than absorb blood. Typical emptying intervals are 6–12 hours depending on flow, with boiling for 5–10 minutes after each cycle. They have a higher upfront cost but can last ~5–10 years and create very little waste. Clean hands and proper fit are essential.',
  },
  {
    id: 'products-choosing',
    title: 'How to choose a menstrual hygiene product',
    source: 'UNICEF Guide to Menstrual Hygiene Materials (2019 summary)',
    category: 'hygiene_products',
    keywords: [
      'choose product',
      'best product',
      'compare products',
      'menstrual hygiene',
      'disposal',
      'hygiene',
      'unicef',
      'product option',
    ],
    summary:
      'No single menstrual product is best for everyone. Compare options by personal comfort, affordability over time, water/soap/drying space (for cloth, reusable pads, and cups), accessible bins (for disposables and tampons), and your flow needs. Always wash hands before and after handling products, never reuse damp items, and never flush pads or tampons.',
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
])

export function searchKnowledgeBase(query: string): KnowledgeEntry | null {
  const normalized = query
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  if (!normalized) return null

  const queryTokens = normalized
    .split(' ')
    .filter((token) => token.length > 2 && !STOP_WORDS.has(token))

  let bestEntry: KnowledgeEntry | null = null
  let bestScore = 0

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
          const matchedParts = kwParts.filter((part) => queryTokens.includes(part))
          if (kwParts.length > 0 && matchedParts.length === kwParts.length) {
            score += 4
          } else if (matchedParts.length > 0) {
            score += matchedParts.length * 1.5
          }
        }
      } else if (
        queryTokens.includes(kwClean) ||
        (kwClean.length >= 4 && normalized.includes(kwClean))
      ) {
        score += 3
      }
    }

    const titleClean = entry.title.toLowerCase()
    for (const token of queryTokens) {
      if (titleClean.includes(token)) {
        score += 1.5
      }
    }

    if (score > bestScore) {
      bestScore = score
      bestEntry = entry
    }
  }

  return bestScore >= 3 ? bestEntry : null
}
