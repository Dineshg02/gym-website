import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { onAuthStateChanged } from 'firebase/auth'
import { collection, deleteDoc, doc, getDoc, getDocs, updateDoc } from 'firebase/firestore'
import { auth, db } from '../../firebase/config'

function formatJoinedDate(createdAt) {
  if (!createdAt) return 'N/A'
  if (typeof createdAt?.toDate === 'function') {
    return createdAt.toDate().toLocaleDateString()
  }

  const parsed = new Date(createdAt)
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toLocaleDateString()
  }

  return 'N/A'
}

export default function ManageUsers() {
  const navigate = useNavigate()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [currentAdminUid, setCurrentAdminUid] = useState('')

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setLoading(true)
      setError('')

      if (!user) {
        navigate('/dashboard')
        return
      }

      try {
        const adminDocRef = doc(db, 'users', user.uid)
        const adminSnapshot = await getDoc(adminDocRef)

        if (!adminSnapshot.exists() || adminSnapshot.data().role !== 'admin') {
          navigate('/dashboard')
          return
        }

        setCurrentAdminUid(user.uid)

        const usersSnapshot = await getDocs(collection(db, 'users'))
        const usersData = usersSnapshot.docs.map((userDoc) => ({
          uid: userDoc.id,
          ...userDoc.data(),
        }))

        setUsers(usersData)
      } catch (fetchError) {
        console.error('Failed to load users:', fetchError)
        setError('Could not load users right now.')
      } finally {
        setLoading(false)
      }
    })

    return () => unsubscribe()
  }, [navigate])

  const handleDeleteUser = async (uid) => {
    try {
      await deleteDoc(doc(db, 'users', uid))
      setUsers((prevUsers) => prevUsers.filter((user) => user.uid !== uid))
    } catch (deleteError) {
      console.error('Delete user failed:', deleteError)
      setError('Failed to delete user.')
    }
  }

  const handleToggleRole = async (uid, currentRole) => {
    const nextRole = currentRole === 'admin' ? 'user' : 'admin'

    try {
      await updateDoc(doc(db, 'users', uid), {
        role: nextRole,
      })

      setUsers((prevUsers) =>
        prevUsers.map((user) =>
          user.uid === uid
            ? {
                ...user,
                role: nextRole,
              }
            : user
        )
      )
    } catch (toggleError) {
      console.error('Toggle role failed:', toggleError)
      setError('Failed to update role.')
    }
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-950 px-4">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-300">Loading Users...</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(249,115,22,0.16),_transparent_30%),linear-gradient(180deg,_#030712_0%,_#111827_100%)] px-4 py-10 sm:px-6">
      <section className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-gray-950/80 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur lg:p-8">
        <header className="mb-6 border-b border-white/10 pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-300">IronFit Admin</p>
          <h1 className="mt-3 text-4xl font-black uppercase tracking-tight text-white">Manage Users</h1>
          {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
        </header>

        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="min-w-full divide-y divide-white/10 text-left">
            <thead className="bg-white/[0.04]">
              <tr>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-gray-300">Email</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-gray-300">Name</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-gray-300">Role</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-gray-300">Joined Date</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-gray-300">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 bg-gray-950/50">
              {users.map((user) => (
                <tr key={user.uid}>
                  <td className="px-4 py-4 text-sm text-gray-100">{user.email || 'N/A'}</td>
                  <td className="px-4 py-4 text-sm text-gray-300">{user.name || 'N/A'}</td>
                  <td className="px-4 py-4">
                    <span className="rounded-full border border-orange-300/30 bg-orange-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-orange-200">
                      {user.role || 'user'}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-300">{formatJoinedDate(user.createdAt)}</td>
                  <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => handleToggleRole(user.uid, user.role || 'user')}
                        className="rounded-full border border-cyan-300/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-cyan-200 transition hover:bg-cyan-500/20"
                      >
                        Toggle Role
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteUser(user.uid)}
                        disabled={user.uid === currentAdminUid}
                        className="rounded-full border border-red-300/30 bg-red-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-red-200 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {users.length === 0 && <p className="mt-5 text-sm text-gray-400">No users found.</p>}
      </section>
    </main>
  )
}
