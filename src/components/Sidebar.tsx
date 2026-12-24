import {
  BookOpen,
  CalendarHeart,
  Home,
  LogOut,
  Scale,
  Settings,
  Sparkles,
  Stethoscope,
  Users,
  X,
} from 'lucide-react'
import type { NavRoute } from '../types/nav'
import { LotusIcon } from './LotusIcon'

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
  icon: typeof Home
}[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'learn', label: 'Learn', icon: BookOpen },
  { id: 'track', label: 'Track', icon: CalendarHeart },
  { id: 'mira', label: 'MIRA', icon: Sparkles },
  { id: 'choose', label: 'Choose', icon: Scale },
  { id: 'connect', label: 'Connect', icon: Stethoscope },
  { id: 'support', label: 'Support', sublabel: 'Sakhi Circle', icon: Users },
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
    <div className="flex h-full w-[240px] flex-col border-r border-line-soft bg-white px-4 py-5">
      {/* Brand header */}
      <div className="mb-6 flex items-center justify-between px-1">
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="flex items-center gap-2.5 text-left"
        >
          <LotusIcon className="h-10 w-10 shrink-0" />
          <div className="leading-tight">
            <div className="text-[17px] font-bold tracking-tight text-plum-dark">
              Sakhi Chakra
            </div>
            <div className="text-[11px] font-medium text-muted-plum">
              Learn • Track • Care
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="rounded-lg p-1.5 text-muted-plum hover:bg-lavender-bg lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation items */}
      <nav aria-label="Primary navigation" className="flex-1 space-y-1">
        {NAV_ITEMS.map(({ id, label, sublabel, icon: Icon }) => {
          const isActive = activeRoute === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleSelect(id)}
              className={`flex w-full items-center gap-3 rounded-2xl px-3.5 py-2.5 text-left text-sm font-semibold transition-all ${
                isActive
                  ? 'bg-plum-primary text-white shadow-sm shadow-plum-primary/25'
                  : 'text-plum-dark/80 hover:bg-lavender-bg hover:text-plum-primary'
              }`}
            >
              <Icon
                className={`h-[18px] w-[18px] shrink-0 ${
                  isActive ? 'text-white' : 'text-plum-primary/80'
                }`}
              />
              <span className="flex flex-col leading-tight">
                <span>{label}</span>
                {sublabel && (
                  <span
                    className={`text-[11px] font-medium ${
                      isActive ? 'text-white/80' : 'text-muted-plum'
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

      {/* Bottom promo card */}
      <div className="mt-5 rounded-[18px] bg-gradient-to-br from-card-pink via-card-lavender to-lavender-bg p-4">
        <p className="text-xs font-semibold leading-relaxed text-plum-dark">
          You are not alone <span aria-hidden="true">💜</span>
        </p>
        <p className="mt-0.5 text-[11px] text-muted-plum">
          Together we thrive.
        </p>
        <button
          type="button"
          onClick={() => handleSelect('support')}
          className="mt-3 w-full rounded-xl bg-white/90 py-1.5 text-xs font-semibold text-plum-primary transition hover:bg-white"
        >
          Open Sakhi Circle
        </button>
      </div>

      {/* Settings & Logout */}
      <div className="mt-4 space-y-1 border-t border-line-soft pt-3">
        <button
          type="button"
          onClick={() => handleSelect('settings')}
          className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2 text-sm font-medium transition ${
            activeRoute === 'settings'
              ? 'bg-card-lavender text-plum-primary font-semibold'
              : 'text-muted-plum hover:bg-lavender-bg hover:text-plum-dark'
          }`}
        >
          <Settings className="h-[17px] w-[17px]" />
          Settings
        </button>
        <button
          type="button"
          onClick={() => {
            onCloseMobile()
            onLogout()
          }}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2 text-sm font-medium text-muted-plum transition hover:bg-card-pink/60 hover:text-rose-700"
        >
          <LogOut className="h-[17px] w-[17px]" />
          Logout
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop fixed 240px sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[240px] lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile collapsible drawer */}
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
