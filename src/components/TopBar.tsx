import { useState } from 'react'
import { Bell, Menu } from 'lucide-react'
import type { NavRoute } from '../types/nav'

interface TopBarProps {
  activeRoute: NavRoute
  displayName: string
  onOpenMobileMenu: () => void
  onNavigate: (route: NavRoute) => void
}

const ROUTE_TITLES: Record<NavRoute, string> = {
  home: 'Home',
  learn: 'Learn',
  track: 'Track Cycle',
  mira: 'MIRA — AI Health Companion',
  choose: 'Choose Products',
  connect: 'Connect with Doctors',
  support: 'Sakhi Circle',
  settings: 'Settings',
}

export function TopBar({
  activeRoute,
  displayName,
  onOpenMobileMenu,
  onNavigate,
}: TopBarProps) {
  const [notifOpen, setNotifOpen] = useState(false)
  const [unreadCount, setUnreadCount] = useState(2)
  const initial = (displayName.trim()[0] ?? 'P').toUpperCase()

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-line-soft/80 bg-lavender-bg/85 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="rounded-xl border border-line-soft bg-white p-2 text-plum-dark shadow-xs transition hover:bg-card-lavender lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div>
          <h1 className="text-base font-bold text-plum-dark sm:text-lg">
            {ROUTE_TITLES[activeRoute]}
          </h1>
          <p className="hidden text-[11px] font-medium text-muted-plum sm:block">
            Sakhi Chakra • Wellness Dashboard
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Notification bell with unread badge */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-label={`Notifications (${unreadCount} unread)`}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-line-soft bg-white text-plum-dark shadow-xs transition hover:bg-card-lavender"
          >
            <Bell className="h-[18px] w-[18px]" />
            {unreadCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-plum-primary px-1 text-[10px] font-bold text-white ring-2 ring-lavender-bg">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="card-shadow absolute right-0 mt-2 w-72 rounded-2xl border border-line-soft bg-white p-3">
              <div className="mb-2 flex items-center justify-between px-1">
                <span className="text-xs font-bold text-plum-dark">
                  Notifications
                </span>
                <button
                  type="button"
                  onClick={() => setUnreadCount(0)}
                  className="text-[11px] font-semibold text-plum-primary hover:underline"
                >
                  Mark all read
                </button>
              </div>
              <div className="space-y-2 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setNotifOpen(false)
                    onNavigate('track')
                  }}
                  className="block w-full rounded-xl bg-card-lavender/60 p-2.5 text-left transition hover:bg-card-lavender"
                >
                  <p className="font-semibold text-plum-dark">
                    Cycle Check-in Reminder
                  </p>
                  <p className="mt-0.5 text-muted-plum">
                    Log today&apos;s mood and symptoms in Track.
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setNotifOpen(false)
                    onNavigate('mira')
                  }}
                  className="block w-full rounded-xl bg-card-pink/55 p-2.5 text-left transition hover:bg-card-pink"
                >
                  <p className="font-semibold text-plum-dark">
                    Meet MIRA, your AI companion
                  </p>
                  <p className="mt-0.5 text-muted-plum">
                    Ask health questions in simple, caring language.
                  </p>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Profile avatar pill */}
        <button
          type="button"
          onClick={() => onNavigate('settings')}
          title={displayName}
          aria-label={`Profile settings for ${displayName}`}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-plum-primary text-sm font-bold text-white shadow-sm shadow-plum-primary/25 ring-2 ring-white transition hover:bg-plum-hover"
        >
          {initial}
        </button>
      </div>
    </header>
  )
}
