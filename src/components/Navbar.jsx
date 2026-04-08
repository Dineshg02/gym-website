import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { signOut } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { auth, db } from '../firebase/config'

const avatarImageMap = {
  1: 'https://th.bing.com/th?q=Mr+Fresh+Cat+Meme&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&dpr=1.3&pid=InlineBlock&rm=3&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247',
  2: 'https://th.bing.com/th/id/OIP.4x7atz9FMNJrZMWQTbCGAwHaFU?w=263&h=189&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
  3: 'https://th.bing.com/th/id/OIP.4x7atz9FMNJrZMWQTbCGAwHaFU?w=263&h=189&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
  4: 'https://th.bing.com/th/id/OIP.Icxp18WL-xLGzgt10XxMVwHaHa?w=197&h=197&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
  5: 'https://th.bing.com/th/id/OIP.qKX_3zjGW8bqVz07aRscfAHaJR?w=156&h=195&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
}

export default function Navbar({ user, darkMode, toggleDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)
  const [profileImage, setProfileImage] = useState(1)
  const [userName, setUserName] = useState('')

  useEffect(() => {
    const checkAdminStatus = async () => {
      if (!user?.uid) {
        setIsAdmin(false)
        setProfileImage(1)
        setUserName('')
        return
      }

      try {
        const userSnapshot = await getDoc(doc(db, 'users', user.uid))
        if (userSnapshot.exists()) {
          const userData = userSnapshot.data()
          setIsAdmin(userData.role === 'admin')
          setProfileImage(userData.profileImage || 1)
          setUserName(userData.name || '')
        } else {
          setIsAdmin(false)
          setProfileImage(1)
          setUserName('')
        }
      } catch (error) {
        console.error('Failed to fetch user role:', error)
        setIsAdmin(false)
        setProfileImage(1)
        setUserName('')
      }
    }

    checkAdminStatus()
    setMenuOpen(false)
  }, [user])

  const handleLogout = async () => {
    try {
      await signOut(auth)
      setMenuOpen(false)
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  return (
    <nav className="border-b border-gray-800 bg-gray-950 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-16 items-center justify-between gap-4 py-4 md:h-20 md:py-0">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gray-700 bg-gray-900 text-gray-200 transition hover:border-orange-400 hover:text-orange-300"
              aria-label="Toggle navigation menu"
            >
              <span className="text-xl leading-none">{menuOpen ? 'X' : '\u2630'}</span>
            </button>

            <Link
              to="/"
              className="text-2xl font-black uppercase tracking-[0.2em] text-white transition-colors hover:text-orange-400"
            >
              IronFit
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2 md:gap-3">
            <button
              onClick={toggleDarkMode}
              className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors ${
                darkMode ? 'bg-orange-500' : 'bg-gray-700'
              }`}
              aria-label="Toggle dark mode"
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                  darkMode ? 'translate-x-8' : 'translate-x-1'
                }`}
              />
            </button>
            <span className="text-xs font-semibold text-gray-200 sm:text-sm">{darkMode ? 'Light Mode' : 'Dark Mode'}</span>

            {user ? (
              <button
                onClick={handleLogout}
                className="rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-400"
              >
                Logout
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  to="/login"
                  className="rounded-full border border-gray-700 px-4 py-2 text-sm font-semibold text-gray-100 transition hover:border-orange-400 hover:text-orange-300"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-400"
                >
                  Signup
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-40 bg-black/60 transition-opacity duration-300 ${menuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={() => setMenuOpen(false)}
      />

      <aside
        className={`fixed left-0 top-0 z-50 h-screen w-72 border-r border-white/10 bg-gray-950/95 p-5 shadow-2xl backdrop-blur transition-transform duration-300 ${menuOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{'\u{1F3CB}\uFE0F'}</span>
              <p className="text-lg font-black uppercase tracking-[0.2em] text-white">IronFit</p>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-700 bg-gray-900 text-sm font-semibold text-gray-200 transition hover:border-orange-400 hover:text-orange-300"
              aria-label="Close sidebar menu"
            >
              X
            </button>
          </div>

          {user && (
            <div className="mt-3 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3">
              <span className="inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-orange-300/60 bg-gray-900 shadow-[0_0_20px_rgba(251,146,60,0.3)]">
                <img
                  src={avatarImageMap[profileImage] || avatarImageMap[1]}
                  alt="User avatar"
                  className="h-full w-full object-cover"
                />
              </span>
              <p className="truncate text-sm font-semibold text-gray-200">
                {userName || user.email?.split('@')[0] || 'Member'}
              </p>
            </div>
          )}
        </div>

        <nav className="flex flex-col gap-1">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="rounded-xl px-3 py-2 text-sm font-medium tracking-wide text-gray-200 transition hover:bg-white/5 hover:text-orange-400"
          >
            Home
          </Link>
          <Link
            to="/equipment"
            onClick={() => setMenuOpen(false)}
            className="rounded-xl px-3 py-2 text-sm font-medium tracking-wide text-gray-200 transition hover:bg-white/5 hover:text-orange-400"
          >
            Equipment
          </Link>
          <Link
            to="/about"
            onClick={() => setMenuOpen(false)}
            className="rounded-xl px-3 py-2 text-sm font-medium tracking-wide text-gray-200 transition hover:bg-white/5 hover:text-orange-400"
          >
            About
          </Link>
          <Link
            to="/bmi"
            onClick={() => setMenuOpen(false)}
            className="rounded-xl px-3 py-2 text-sm font-medium tracking-wide text-gray-200 transition hover:bg-white/5 hover:text-orange-400"
          >
            BMI
          </Link>
          <Link
            to="/dashboard"
            onClick={() => setMenuOpen(false)}
            className="rounded-xl px-3 py-2 text-sm font-medium tracking-wide text-gray-200 transition hover:bg-white/5 hover:text-orange-400"
          >
            Dashboard
          </Link>
          <Link
            to="/profile"
            onClick={() => setMenuOpen(false)}
            className="rounded-xl px-3 py-2 text-sm font-medium tracking-wide text-gray-200 transition hover:bg-white/5 hover:text-orange-400"
          >
            Profile
          </Link>
          {isAdmin && (
            <Link
              to="/admin"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-medium tracking-wide text-gray-200 transition hover:bg-white/5 hover:text-orange-400"
            >
              Admin
            </Link>
          )}
        </nav>
      </aside>
    </nav>
  )
}
