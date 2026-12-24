import {
  BookOpen,
  CalendarDays,
  Home,
  LogOut,
  Scale,
  Settings,
  Stethoscope,
  Users,
  X,
} from 'lucide-react'
import type { NavRoute } from '../types/nav'
import { LotusIcon } from './LotusIcon'
import { MiraButterflyIcon } from './MiraButterflyIcon'

interface SidebarProps {
  activeRoute: NavRoute
  onNavigate: (route: NavRoute) => void
  onLogout: () => void
  mobileOpen: boolean
  onCloseMobile: () => void
  activeCircleName?: string | null
}

const NAV_ITEMS: {
  id: NavRoute
  label: string
  sublabel?: string
  icon?: typeof Home
  useButterfly?: boolean
}[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'learn', label: 'Learn', icon: BookOpen },
  { id: 'track', label: 'Track', icon: CalendarDays },
  { id: 'mira', label: 'MIRA', useButterfly: true },
  { id: 'choose', label: 'Choose', icon: Scale },
  { id: 'connect', label: 'Connect', icon: Stethoscope },
  { id: 'support', label: 'Support', sublabel: '(Sakhi Circle)', icon: Users },
]

export function Sidebar({
  activeRoute,
  onNavigate,
  onLogout,
  mobileOpen,
  onCloseMobile,
  activeCircleName,
}: SidebarProps) {
  const handleSelect = (route: NavRoute) => {
    onNavigate(route)
    onCloseMobile()
  }

  const sidebarContent = (
    <div className="flex h-full w-[224px] flex-col bg-lavender-bg px-3.5 py-5">
      {/* Close button on mobile */}
      <div className="mb-1 flex justify-end lg:hidden">
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="rounded-lg p-1 text-muted-plum hover:bg-white/70"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Centered brand block matching mockup */}
      <button
        type="button"
        onClick={() => handleSelect('home')}
        className="mb-5 flex flex-col items-center text-center"
      >
        <LotusIcon className="h-12 w-16" />
        <span className="mt-1 text-[22px] font-extrabold leading-[1.05] tracking-tight text-[#4A176D]">
          Sakhi
          <span className="block">Chakra</span>
        </span>
        <span className="mt-1.5 text-[10px] font-semibold tracking-wide text-plum-dark/70">
          Learn â€¢ Track â€¢ Care
        </span>
      </button>

      {/* Navigation items */}
      <nav aria-label="Primary navigation" className="flex-1 space-y-1">
        {NAV_ITEMS.map(({ id, label, sublabel, icon: Icon, useButterfly }) => {
          const isActive = activeRoute === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleSelect(id)}
              className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-[13.5px] font-semibold transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-[#9333EA] to-[#7C229A] text-white shadow-md shadow-purple-700/20'
                  : 'text-plum-dark/85 hover:bg-white/70 hover:text-plum-primary'
              }`}
            >
              {useButterfly ? (
                <MiraButterflyIcon className="h-7 w-8 sm:h-6 sm:w-7 shrink-0" />
              ) : Icon ? (
                <Icon
                  className={`h-[18px] w-[18px] shrink-0 ${
                    isActive ? 'text-white' : 'text-[#5B21B6]'
                  }`}
                  strokeWidth={2}
                />
              ) : null}
              <span className="flex flex-col leading-tight">
                <span>{label}</span>
                {sublabel && (
                  <span
                    className={`text-[11px] font-medium ${
                      isActive ? 'text-white/85' : 'text-plum-dark/70'
                    }`}
                  >
                    {sublabel}
                  </span>
                )}
              </span>
              {id === 'support' && activeCircleName && !isActive && (
                <span
                  title={`Active circle: ${activeCircleName}`}
                  className="ml-auto h-2 w-2 shrink-0 rounded-full bg-plum-primary"
                />
              )}
            </button>
          )
        })}
      </nav>

      {/* Bottom blush promo card with women illustration */}
      <div className="mt-4 overflow-hidden rounded-[18px] bg-gradient-to-b from-[#FCE1EE] to-[#F9D5E8] pt-3.5 text-center">
        <p className="px-3 text-[13px] font-bold leading-snug text-[#4A176D]">
          You are
          <span className="block">
            not alone <span aria-hidden="true">ðŸ’œ</span>
          </span>
        </p>
        <p className="mt-0.5 px-3 text-[10.5px] font-medium text-plum-dark/75">
          Together we thrive.
        </p>
        <button
          type="button"
          onClick={() => handleSelect('support')}
          className="mt-2.5 block w-full overflow-hidden"
          aria-label="Open Sakhi Circle"
        >
          <img
            src="/images/sakhi-circle.jpg"
            alt="Women supporting each other"
            className="h-24 w-full object-cover object-top mix-blend-multiply"
          />
        </button>
      </div>

      {/* Settings & Logout */}
      <div className="mt-3 space-y-0.5 px-1">
        <button
          type="button"
          onClick={() => handleSelect('settings')}
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-[13px] font-medium transition ${
            activeRoute === 'settings'
              ? 'bg-white text-plum-primary font-semibold'
              : 'text-plum-dark/80 hover:bg-white/60'
          }`}
        >
          <Settings className="h-[17px] w-[17px] text-[#4A176D]" />
          Settings
        </button>
        <button
          type="button"
          onClick={() => {
            onCloseMobile()
            onLogout()
          }}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-[13px] font-medium text-plum-dark/80 transition hover:bg-white/60 hover:text-rose-700"
        >
          <LogOut className="h-[17px] w-[17px] text-[#4A176D]" />
          Logout
        </button>
      </div>
    </div>
  )

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[224px] lg:block">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            aria-label="Close navigation overlay"
            onClick={onCloseMobile}
            className="fixed inset-0 bg-plum-dark/35 backdrop-blur-[2px]"
          />
          <aside className="relative z-10 h-full shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  )
}

