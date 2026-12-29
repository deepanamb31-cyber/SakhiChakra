export const LIFE_STAGES = [
  'Menstruating',
  'Trying to Conceive',
  'Pregnant',
  'Postpartum',
  'Perimenopause/Menopause',
] as const

export type LifeStage = (typeof LIFE_STAGES)[number]

export interface LifeStageOption {
  value: LifeStage
  label: string
  description: string
  emoji: string
  cardClass: string
  selectedClass: string
}

export const LIFE_STAGE_OPTIONS: LifeStageOption[] = [
  {
    value: 'Menstruating',
    label: 'Menstruating',
    description: 'Tracking periods, flow, moods, and cycle patterns',
    emoji: '🌸',
    cardClass: 'bg-card-pink/60 border-card-pink-pill text-[#6D1B4B]',
    selectedClass: 'bg-card-pink border-plum-primary ring-2 ring-plum-primary/25 text-[#3B0764]',
  },
  {
    value: 'Trying to Conceive',
    label: 'Trying to Conceive',
    description: 'Following fertile windows, ovulation, and wellness prep',
    emoji: '✨',
    cardClass: 'bg-card-lavender/60 border-card-lavender-pill text-[#4C1D95]',
    selectedClass: 'bg-card-lavender border-plum-primary ring-2 ring-plum-primary/25 text-[#3B0764]',
  },
  {
    value: 'Pregnant',
    label: 'Pregnant',
    description: 'Supportive guidance and symptom care during pregnancy',
    emoji: '🤰',
    cardClass: 'bg-card-mint/65 border-card-mint-pill text-[#0F5A41]',
    selectedClass: 'bg-card-mint border-plum-primary ring-2 ring-plum-primary/25 text-[#0F5A41]',
  },
  {
    value: 'Postpartum',
    label: 'Postpartum',
    description: 'Recovery, nutrition, and gentle care after birth',
    emoji: '💜',
    cardClass: 'bg-card-blue/65 border-card-blue-pill text-[#0C4A6E]',
    selectedClass: 'bg-card-blue border-plum-primary ring-2 ring-plum-primary/25 text-[#0C4A6E]',
  },
  {
    value: 'Perimenopause/Menopause',
    label: 'Perimenopause/Menopause',
    description: 'Navigating hormonal shifts, comfort, and midlife health',
    emoji: '🌿',
    cardClass: 'bg-card-peach/65 border-card-peach-pill text-[#7C3A0B]',
    selectedClass: 'bg-card-peach border-plum-primary ring-2 ring-plum-primary/25 text-[#7C3A0B]',
  },
]

export function isLifeStage(value: string | null | undefined): value is LifeStage {
  return LIFE_STAGES.includes(value as LifeStage)
}

export function formatIndianPhone(phone?: string | null): string {
  if (!phone) return ''
  const digits = phone.replace(/\D/g, '')
  if (digits.length === 12 && digits.startsWith('91')) {
    const local = digits.slice(2)
    return `+91 ${local.slice(0, 5)} ${local.slice(5)}`
  }
  if (digits.length === 10) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`
  }
  return phone
}
