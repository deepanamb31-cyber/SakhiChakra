import { useCallback, useEffect, useState } from 'react'
import { Sidebar } from './components/Sidebar'
import { TopBar } from './components/TopBar'
import { supabase } from './lib/supabase'
import { ChooseScreen } from './screens/ChooseScreen'
import { ConnectScreen } from './screens/ConnectScreen'
import { HomeScreen } from './screens/HomeScreen'
import { LearnScreen } from './screens/LearnScreen'
import { MiraScreen } from './screens/MiraScreen'
import { SakhiCircleScreen } from './screens/SakhiCircleScreen'
import { SettingsScreen } from './screens/SettingsScreen'
import { TrackScreen } from './screens/TrackScreen'
import type { Tables } from './types/database.types'
import type { NavRoute } from './types/nav'

const ACTIVE_GROUP_KEY = 'sakhichakra_active_group_id'
const DISPLAY_NAME_KEY = 'sakhichakra_display_name'

function getInitialGroupId(): { groupId: string | null; fromUrl: boolean } {
  const params = new URLSearchParams(window.location.search)
  const urlGroup = params.get('group')
  if (urlGroup) {
    return { groupId: urlGroup, fromUrl: true }
  }
  const stored = window.localStorage.getItem(ACTIVE_GROUP_KEY)
  return { groupId: stored, fromUrl: false }
}

function App() {
  const [initialGroup] = useState(() => getInitialGroupId())
  const [activeRoute, setActiveRoute] = useState<NavRoute>(
    initialGroup.fromUrl ? 'support' : 'home',
  )
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [displayName, setDisplayName] = useState<string>(
    () => window.localStorage.getItem(DISPLAY_NAME_KEY) || 'Priya',
  )

  // Active Sakhi Circle state (persisted via ?group=<id> + localStorage)
  const [activeCircleId, setActiveCircleId] = useState<string | null>(
    initialGroup.groupId,
  )
  const [activeCircleName, setActiveCircleName] = useState<string | null>(null)
  const [activeCircleMemberCount, setActiveCircleMemberCount] = useState(0)
  const [toast, setToast] = useState<string | null>(null)

  const showToast = useCallback((message: string) => {
    setToast(message)
    window.setTimeout(() => {
      setToast((curr) => (curr === message ? null : curr))
    }, 2800)
  }, [])

  // Preload active circle info for Home / Sidebar on initial load
  useEffect(() => {
    if (!initialGroup.groupId) return
    let mounted = true
    async function hydrateActiveCircle() {
      const [{ data: circle }, { count }] = await Promise.all([
        supabase
          .from('sakhi_circles')
          .select('id, name')
          .eq('id', initialGroup.groupId!)
          .maybeSingle(),
        supabase
          .from('sakhi_circle_members')
          .select('id', { count: 'exact', head: true })
          .eq('circle_id', initialGroup.groupId!),
      ])
      if (!mounted) return
      if (circle) {
        setActiveCircleName(circle.name)
        setActiveCircleMemberCount(count ?? 0)
        window.localStorage.setItem(ACTIVE_GROUP_KEY, circle.id)
      }
    }
    void hydrateActiveCircle()
    return () => {
      mounted = false
    }
  }, [initialGroup.groupId])

  const handleSelectCircle = useCallback(
    (circle: Tables<'sakhi_circles'> | null, memberCount: number) => {
      if (!circle) {
        setActiveCircleId(null)
        setActiveCircleName(null)
        setActiveCircleMemberCount(0)
        window.localStorage.removeItem(ACTIVE_GROUP_KEY)
        return
      }
      setActiveCircleId(circle.id)
      setActiveCircleName(circle.name)
      setActiveCircleMemberCount(memberCount)
      window.localStorage.setItem(ACTIVE_GROUP_KEY, circle.id)

      const url = new URL(window.location.href)
      if (url.searchParams.get('group') !== circle.id) {
        url.searchParams.set('group', circle.id)
        window.history.replaceState(null, '', `${url.pathname}${url.search}`)
      }
    },
    [],
  )

  const handleNavigate = useCallback((route: NavRoute) => {
    setActiveRoute(route)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleUpdateDisplayName = useCallback((name: string) => {
    setDisplayName(name)
    window.localStorage.setItem(DISPLAY_NAME_KEY, name)
  }, [])

  const handleLogout = useCallback(async () => {
    await supabase.auth.signOut()
    showToast('Signed out safely. See you soon 💜')
    setActiveRoute('home')
  }, [showToast])

  return (
    <div className="min-h-svh bg-canvas text-plum-dark">
      <Sidebar
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        onLogout={() => void handleLogout()}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        activeCircleName={activeCircleName}
      />

      <div className="flex min-h-svh flex-col lg:pl-[224px]">
        <TopBar
          activeRoute={activeRoute}
          displayName={displayName}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onNavigate={handleNavigate}
        />

        <main className="mx-auto w-full max-w-[1260px] flex-1 px-4 pb-6 pt-1 sm:px-6 lg:px-7">
          {activeRoute === 'home' && (
            <HomeScreen
              displayName={displayName}
              onNavigate={handleNavigate}
              activeCircleName={activeCircleName}
              activeCircleMemberCount={activeCircleMemberCount}
            />
          )}

          {activeRoute === 'learn' && <LearnScreen />}

          {activeRoute === 'track' && (
            <TrackScreen onNavigate={handleNavigate} />
          )}

          {activeRoute === 'mira' && (
            <MiraScreen onNavigate={handleNavigate} />
          )}

          {activeRoute === 'choose' && <ChooseScreen />}

          {activeRoute === 'connect' && <ConnectScreen />}

          {activeRoute === 'support' && (
            <SakhiCircleScreen
              defaultMemberName={displayName}
              activeCircleId={activeCircleId}
              onSelectCircle={handleSelectCircle}
            />
          )}

          {activeRoute === 'settings' && (
            <SettingsScreen
              displayName={displayName}
              onUpdateDisplayName={handleUpdateDisplayName}
            />
          )}
        </main>
      </div>

      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 rounded-2xl bg-plum-primary px-4 py-3 text-xs font-semibold text-white shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  )
}

export default App
