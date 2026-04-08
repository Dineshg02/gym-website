import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { onAuthStateChanged } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { auth, db } from '../firebase/config'

const quickLinks = [
  {
    to: '/equipment',
    title: 'Equipment',
    description: 'Explore training machines, free weights, and essentials for every session.',
    icon: (
      <svg className="h-6 w-6 text-orange-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 9v6m16-6v6M7 8l10 8M7 16l10-8M3 8h2m14 8h2M3 16h2m14-8h2" />
      </svg>
    ),
  },
  {
    to: '/profile',
    title: 'Profile',
    description: 'Update personal details, goals, and progress settings in your account.',
    icon: (
      <svg className="h-6 w-6 text-orange-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 7a3 3 0 11-6 0 3 3 0 016 0zm4 13a7 7 0 10-14 0h14z" />
      </svg>
    ),
  },
  {
    to: '/about',
    title: 'About',
    description: 'Learn more about IronFit programs, mission, and the community culture.',
    icon: (
      <svg className="h-6 w-6 text-orange-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 8h.01M11 12h1v4h1m-7 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
]

export default function Dashboard() {
  const [currentUser, setCurrentUser] = useState(null)
  const [userData, setUserData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setLoading(true)
      setError('')
      setCurrentUser(user)

      if (!user) {
        setUserData(null)
        setLoading(false)
        return
      }

      try {
        const userRef = doc(db, 'users', user.uid)
        const userSnapshot = await getDoc(userRef)
        setUserData(userSnapshot.exists() ? userSnapshot.data() : null)
      } catch (fetchError) {
        console.error('Failed to load user profile:', fetchError)
        setError('Could not load your profile right now.')
      } finally {
        setLoading(false)
      }
    })

    return () => unsubscribe()
  }, [])

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-950 px-4">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-gray-300">Loading Dashboard...</p>
      </main>
    )
  }

  if (!currentUser) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-950 px-4">
        <div className="rounded-3xl border border-white/10 bg-gray-900/80 p-8 text-center">
          <h1 className="text-2xl font-black uppercase tracking-tight text-white">Please login first</h1>
          <p className="mt-3 text-sm text-gray-400">Sign in to view your IronFit dashboard.</p>
          <Link
            to="/login"
            className="mt-6 inline-flex rounded-full bg-orange-500 px-5 py-2 text-sm font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-orange-400"
          >
            Go to Login
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(249,115,22,0.17),_transparent_30%),linear-gradient(180deg,_#030712_0%,_#111827_100%)] px-4 py-10 sm:px-6">
      <section className="mx-auto max-w-6xl rounded-[2rem] border border-white/10 bg-gray-950/75 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur lg:p-10">
        <header className="flex flex-col gap-5 border-b border-white/10 pb-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-300">IronFit Dashboard</p>
            <h1 className="mt-3 text-4xl font-black uppercase tracking-tight text-white">Welcome back!</h1>
            <p className="mt-3 text-sm text-gray-300">
              {userData?.name ? `Great to see you, ${userData.name}.` : `Signed in as ${currentUser.email}.`}
            </p>
            {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
          </div>

          {userData?.role === 'admin' && (
            <Link
              to="/admin"
              className="inline-flex items-center rounded-full border border-orange-300/40 bg-orange-500/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-orange-200 transition hover:bg-orange-500/20"
            >
              Admin Panel
            </Link>
          )}
        </header>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {quickLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-orange-300/40 hover:bg-white/[0.05]"
            >
              <div className="mb-5 inline-flex rounded-2xl border border-orange-300/30 bg-orange-500/10 p-3">
                {item.icon}
              </div>
              <h2 className="text-xl font-bold uppercase tracking-wide text-white">{item.title}</h2>
              <p className="mt-3 text-sm leading-7 text-gray-300">{item.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
