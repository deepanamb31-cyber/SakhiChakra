import { useCallback, useEffect, useState } from 'react'
import { onAuthStateChanged, signOut, type User } from 'firebase/auth'
import { Loader2 } from 'lucide-react'
import { LotusIcon } from './components/LotusIcon'
import { Sidebar } from './components/Sidebar'
import { TopBar } from './components/TopBar'
import { WelcomeProfileCard } from './components/WelcomeProfileCard'
import { auth } from './lib/firebase'
import { isLifeStage, type LifeStage } from './lib/lifeStages'
import { supabase } from './lib/supabase'
import { ChooseScreen } from './screens/ChooseScreen'
import { ConnectScreen } from './screens/ConnectScreen'
import { HomeScreen } from './screens/HomeScreen'
import { LearnScreen } from './screens/LearnScreen'
import { LoginScreen } from './screens/LoginScreen'
import { MiraScreen } from './screens/MiraScreen'
import { SakhiCircleScreen } from './screens/SakhiCircleScreen'
import { SettingsScreen } from './screens/SettingsScreen'
import { TrackScreen } from './screens/TrackScreen'
import type { Tables } from './types/database.types'
import type { NavRoute } from './types/nav'

const ACTIVE_GROUP_KEY = 'sakhichakra_active_group_id'
const DISPLAY_NAME_KEY = 'sakhichakra_display_name'
const LIFE_STAGE_KEY = 'sakhichakra_life_stage'

function getInitialGroupId(): { groupId: string | null; fromUrl: boolean } {
  const params = new URLSearchParams(window.location.search)
  const urlGroup = params.get('group')
  if (urlGroup) {
    return { groupId: urlGroup, fromUrl: true }
  }
  const stored = window.localStorage.getItem(ACTIVE_GROUP_KEY)
  return { groupId: stored, fromUrl: false }
}

function AppLoadingScreen({ label }: { label: string }) {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-gradient-to-br from-[#FCE6F3] via-[#F7ECFD] to-[#E6D6FC] px-4 text-center">
      <LotusIcon className="h-14 w-18 animate-pulse" />
      <p className="mt-3 text-lg font-extrabold text-[#3B0764]">Sakhi Chakra</p>
      <div className="mt-2 inline-flex items-center gap-2 text-xs font-medium text-muted-plum">
        <Loader2 className="h-3.5 w-3.5 animate-spin text-plum-primary" />
        {label}
      </div>
    </div>
  )
}

function App() {
  const [user, setUser] = useState<User | null>(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [profileResolvedForUserId, setProfileResolvedForUserId] = useState<
    string | null
  >(null)
  const [needsOnboarding, setNeedsOnboarding] = useState(false)
  const [lifeStage, setLifeStage] = useState<LifeStage | null>(() => {
    const stored = window.localStorage.getItem(LIFE_STAGE_KEY)
    return isLifeStage(stored) ? stored : null
  })

  const [initialGroup] = useState(() => getInitialGroupId())
  const [activeRoute, setActiveRoute] = useState<NavRoute>(
    initialGroup.fromUrl ? 'support' : 'home',
  )
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [displayName, setDisplayName] = useState<string>(
    () => window.localStorage.getItem(DISPLAY_NAME_KEY) || '',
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

  // Restore persisted Firebase Auth session & listen for auth changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser)
      setAuthLoading(false)
      if (!nextUser) {
        setProfileResolvedForUserId(null)
        setNeedsOnboarding(false)
        setActiveCircleName(null)
        setActiveCircleMemberCount(0)
      }
    })

    return () => {
      unsubscribe()
    }
  }, [])

  // Check user_profiles in Supabase for Firebase user.uid after login / refresh
  useEffect(() => {
    const userId = user?.uid
    if (!userId) return
    if (profileResolvedForUserId === userId) return

    let mounted = true

    async function checkProfile() {
      const { data: profile, error } = await supabase
        .from('user_profiles')
        .select('id, display_name, life_stage')
        .eq('id', userId!)
        .maybeSingle()

      if (!mounted) return

      if (error) {
        // Show onboarding card so the user can see any schema/RLS error clearly
        setNeedsOnboarding(true)
        setProfileResolvedForUserId(userId!)
        return
      }

      const name = profile?.display_name?.trim() ?? ''
      const stage = isLifeStage(profile?.life_stage)
        ? profile.life_stage
        : null

      setDisplayName(name)
      setLifeStage(stage)

      if (name) {
        window.localStorage.setItem(DISPLAY_NAME_KEY, name)
      }
      if (stage) {
        window.localStorage.setItem(LIFE_STAGE_KEY, stage)
      }

      setNeedsOnboarding(!profile || !name || !stage)
      setProfileResolvedForUserId(userId!)
    }

    void checkProfile()
    return () => {
      mounted = false
    }
  }, [user?.uid, profileResolvedForUserId])

  // Preload active circle info for Home / Sidebar once authenticated
  useEffect(() => {
    if (!user || !initialGroup.groupId) return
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
  }, [user, initialGroup.groupId])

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

  const handleUpdateLifeStage = useCallback((stage: LifeStage) => {
    setLifeStage(stage)
    window.localStorage.setItem(LIFE_STAGE_KEY, stage)
  }, [])

  const handleOnboardingComplete = useCallback(
    (name: string, stage: LifeStage) => {
      setDisplayName(name)
      setLifeStage(stage)
      window.localStorage.setItem(DISPLAY_NAME_KEY, name)
      window.localStorage.setItem(LIFE_STAGE_KEY, stage)
      setNeedsOnboarding(false)
      showToast(`Welcome to Sakhi Chakra, ${name}! 💜`)
    },
    [showToast],
  )

  const handleLogout = useCallback(async () => {
    await signOut(auth)
    window.localStorage.removeItem(DISPLAY_NAME_KEY)
    window.localStorage.removeItem(LIFE_STAGE_KEY)
    setDisplayName('')
    setLifeStage(null)
    setProfileResolvedForUserId(null)
    setNeedsOnboarding(false)
    setActiveRoute('home')
    showToast('Signed out safely. See you soon 💜')
  }, [showToast])

  if (authLoading) {
    return <AppLoadingScreen label="Restoring your session..." />
  }

  if (!user) {
    return (
      <>
        <LoginScreen />
        {toast && (
          <div
            role="status"
            className="fixed bottom-5 right-5 z-50 rounded-2xl bg-plum-primary px-4 py-3 text-xs font-semibold text-white shadow-lg"
          >
            {toast}
          </div>
        )}
      </>
    )
  }

  if (profileResolvedForUserId !== user.uid) {
    return <AppLoadingScreen label="Loading your profile..." />
  }

  if (needsOnboarding) {
    return (
      <WelcomeProfileCard
        userId={user.uid}
        email={user.email}
        phone={user.phoneNumber}
        initialName={displayName}
        initialLifeStage={lifeStage}
        onComplete={handleOnboardingComplete}
        onSignOut={() => void handleLogout()}
      />
    )
  }

  const safeDisplayName = displayName || 'Sakhi'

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
          displayName={safeDisplayName}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onNavigate={handleNavigate}
        />

        <main className="mx-auto w-full max-w-[1260px] flex-1 px-4 pb-6 pt-1 sm:px-6 lg:px-7">
          {activeRoute === 'home' && (
            <HomeScreen
              userId={user.uid}
              displayName={safeDisplayName}
              onNavigate={handleNavigate}
              activeCircleName={activeCircleName}
              activeCircleMemberCount={activeCircleMemberCount}
            />
          )}

          {activeRoute === 'learn' && <LearnScreen />}

          {activeRoute === 'track' && <TrackScreen userId={user.uid} />}

          {activeRoute === 'mira' && (
            <MiraScreen userId={user.uid} onNavigate={handleNavigate} />
          )}

          {activeRoute === 'choose' && <ChooseScreen />}

          {activeRoute === 'connect' && <ConnectScreen />}

          {activeRoute === 'support' && (
            <SakhiCircleScreen
              userId={user.uid}
              defaultMemberName={safeDisplayName}
              activeCircleId={activeCircleId}
              onSelectCircle={handleSelectCircle}
            />
          )}

          {activeRoute === 'settings' && (
            <SettingsScreen
              userId={user.uid}
              email={user.email}
              phone={user.phoneNumber}
              displayName={safeDisplayName}
              lifeStage={lifeStage}
              onUpdateDisplayName={handleUpdateDisplayName}
              onUpdateLifeStage={handleUpdateLifeStage}
              onSignOut={handleLogout}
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
