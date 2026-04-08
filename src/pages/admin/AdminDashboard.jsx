import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { onAuthStateChanged } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { auth, db } from '../../firebase/config'

const adminLinks = [
  {
    to: '/admin/users',
    title: 'Manage Users',
    description: 'View member records, roles, and keep community access organized.',
    icon: (
      <svg className="h-6 w-6 text-orange-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M17 20h5v-1a4 4 0 00-5-3.87M17 20H7m10 0v-1a4 4 0 00-.88-2.5M7 20H2v-1a4 4 0 015-3.87M7 20v-1c0-.9.3-1.73.82-2.4M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    to: '/admin/equipment',
    title: 'Manage Equipment',
    description: 'Add, update, and maintain equipment listings shown across IronFit.',
    icon: (
      <svg className="h-6 w-6 text-orange-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 9v6m16-6v6M7 8l10 8M7 16l10-8M3 8h2m14 8h2M3 16h2m14-8h2" />
      </svg>
    ),
  },
]

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [adminEmail, setAdminEmail] = useState('')

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setLoading(true)

      if (!user) {
        navigate('/dashboard')
        return
      }

      try {
        const userRef = doc(db, 'users', user.uid)
        const userSnapshot = await getDoc(userRef)

        if (!userSnapshot.exists() || userSnapshot.data().role !== 'admin') {
          navigate('/dashboard')
          return
        }

        setAdminEmail(user.email || '')
      } catch (error) {
        console.error('Admin access check failed:', error)
        navigate('/dashboard')
      } finally {
        setLoading(false)
      }
    })

    return () => unsubscribe()
  }, [navigate])

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-950 px-4">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-300">Loading Admin Panel...</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(249,115,22,0.18),_transparent_28%),linear-gradient(180deg,_#030712_0%,_#111827_100%)] px-4 py-10 sm:px-6">
      <section className="mx-auto max-w-5xl rounded-[2rem] border border-white/10 bg-gray-950/80 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur lg:p-10">
        <header className="border-b border-white/10 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-300">IronFit Admin</p>
          <h1 className="mt-3 text-4xl font-black uppercase tracking-tight text-white">Admin Panel</h1>
          {adminEmail && <p className="mt-3 text-sm text-gray-300">{adminEmail}</p>}
        </header>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {adminLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-orange-300/40 hover:bg-white/[0.05]"
            >
              <div className="mb-5 inline-flex rounded-2xl border border-orange-300/30 bg-orange-500/10 p-3">
                {item.icon}
              </div>
              <h2 className="text-2xl font-bold uppercase tracking-tight text-white">{item.title}</h2>
              <p className="mt-3 text-sm leading-7 text-gray-300">{item.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
