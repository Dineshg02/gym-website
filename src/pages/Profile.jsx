import { useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { doc, getDoc, updateDoc } from 'firebase/firestore'
import { useNavigate } from 'react-router-dom'
import { auth, db } from '../firebase/config'

const avatarOptions = [
  {
    id: 1,
    imageUrl:
      'https://th.bing.com/th?q=Mr+Fresh+Cat+Meme&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&dpr=1.3&pid=InlineBlock&rm=3&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247',
  },
  {
    id: 2,
    imageUrl: 'https://th.bing.com/th/id/OIP.4x7atz9FMNJrZMWQTbCGAwHaFU?w=263&h=189&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
  },
  {
    id: 3,
    imageUrl: 'https://th.bing.com/th/id/OIP.4x7atz9FMNJrZMWQTbCGAwHaFU?w=263&h=189&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
  },
  {
    id: 4,
    imageUrl: 'https://th.bing.com/th/id/OIP.Icxp18WL-xLGzgt10XxMVwHaHa?w=197&h=197&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
  },
  {
    id: 5,
    imageUrl: 'https://th.bing.com/th/id/OIP.qKX_3zjGW8bqVz07aRscfAHaJR?w=156&h=195&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
  },
]

export default function Profile() {
  const navigate = useNavigate()
  const [uid, setUid] = useState('')
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [weightUnit, setWeightUnit] = useState('kg')
  const [heightUnit, setHeightUnit] = useState('cm')
  const [profileImage, setProfileImage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setLoading(true)
      setError('')

      if (!user) {
        navigate('/login')
        return
      }

      setUid(user.uid)
      setEmail(user.email || '')

      try {
        const userRef = doc(db, 'users', user.uid)
        const userSnapshot = await getDoc(userRef)

        if (userSnapshot.exists()) {
          const userData = userSnapshot.data()
          setName(userData.name || '')
          setAge(userData.age || '')
          setWeight(userData.weight || '')
          setHeight(userData.height || '')
          setWeightUnit(userData.weightUnit || 'kg')
          setHeightUnit(userData.heightUnit || 'cm')
          setProfileImage(userData.profileImage || 1)
        }
      } catch (fetchError) {
        console.error('Profile fetch error:', fetchError)
        setError('Could not load your profile data.')
      } finally {
        setLoading(false)
      }
    })

    return () => unsubscribe()
  }, [navigate])

  const handleSave = async (event) => {
    event.preventDefault()
    if (!uid) return

    setSaving(true)
    setError('')
    setSuccess('')

    try {
      const userRef = doc(db, 'users', uid)
      await updateDoc(userRef, {
        name,
        age,
        weight,
        weightUnit,
        height,
        heightUnit,
        profileImage,
      })
      setSuccess('Profile saved successfully.')
    } catch (saveError) {
      console.error('Profile update error:', saveError)
      setError('Failed to save profile. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-950 px-4">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-300">Loading Profile...</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(249,115,22,0.17),_transparent_28%),linear-gradient(180deg,_#030712_0%,_#111827_100%)] px-4 py-10 sm:px-6">
      <section className="mx-auto max-w-3xl rounded-[2rem] border border-white/10 bg-gray-950/80 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur lg:p-10">
        <header className="border-b border-white/10 pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-300">IronFit Profile</p>
          <h1 className="mt-3 text-4xl font-black uppercase tracking-tight text-white">Profile Settings</h1>
          <p className="mt-3 text-sm text-gray-300">{email}</p>
        </header>

        <form className="mt-7 space-y-6" onSubmit={handleSave}>
          {error && <p className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</p>}
          {success && (
            <p className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
              {success}
            </p>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-200">
                Name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-gray-900 px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-orange-400"
                placeholder="Optional"
              />
            </div>

            <div>
              <label htmlFor="age" className="mb-2 block text-sm font-medium text-gray-200">
                Age
              </label>
              <input
                id="age"
                type="number"
                min="0"
                value={age}
                onChange={(event) => setAge(event.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-gray-900 px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-orange-400"
                placeholder="Optional"
              />
            </div>

            <div>
              <label htmlFor="weight" className="mb-2 block text-sm font-medium text-gray-200">
                Weight
              </label>
              <div className="flex gap-2">
                <input
                  id="weight"
                  type="text"
                  value={weight}
                  onChange={(event) => setWeight(event.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-gray-900 px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-orange-400"
                  placeholder="Optional"
                />
                <select
                  value={weightUnit}
                  onChange={(event) => setWeightUnit(event.target.value)}
                  className="rounded-2xl border border-white/10 bg-gray-900 px-3 py-3 text-white outline-none transition focus:border-orange-400"
                >
                  <option value="kg">kg</option>
                  <option value="lbs">lbs</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="height" className="mb-2 block text-sm font-medium text-gray-200">
                Height
              </label>
              <div className="flex gap-2">
                <input
                  id="height"
                  type="text"
                  value={height}
                  onChange={(event) => setHeight(event.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-gray-900 px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-orange-400"
                  placeholder="Optional"
                />
                <select
                  value={heightUnit}
                  onChange={(event) => setHeightUnit(event.target.value)}
                  className="rounded-2xl border border-white/10 bg-gray-900 px-3 py-3 text-white outline-none transition focus:border-orange-400"
                >
                  <option value="cm">cm</option>
                  <option value="ft">ft</option>
                </select>
              </div>
            </div>
          </div>

          <div>
            <p className="mb-3 text-sm font-medium text-gray-200">Profile Image</p>
            <div className="flex flex-wrap gap-3">
              {avatarOptions.map((avatar) => {
                const isActive = profileImage === avatar.id

                return (
                  <button
                    key={avatar.id}
                    type="button"
                    onClick={() => setProfileImage(avatar.id)}
                    className={`inline-flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border bg-gray-900 transition ${
                      isActive
                        ? 'border-orange-300 shadow-[0_0_22px_rgba(251,146,60,0.55)] ring-2 ring-orange-300/60'
                        : 'border-white/15 hover:border-orange-300/50'
                    }`}
                    aria-label={`Select profile image ${avatar.id}`}
                  >
                    <img src={avatar.imageUrl} alt={`Profile option ${avatar.id}`} className="h-full w-full object-cover" />
                  </button>
                )
              })}
            </div>

            <div className="mt-5">
              <p className="mb-2 text-xs uppercase tracking-[0.2em] text-gray-400">Selected Avatar</p>
              <div className="inline-flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border border-orange-300/70 bg-gray-900 shadow-[0_0_28px_rgba(251,146,60,0.35)]">
                <img
                  src={avatarOptions.find((avatar) => avatar.id === profileImage)?.imageUrl || avatarOptions[0].imageUrl}
                  alt="Selected profile avatar"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-2xl bg-orange-500 px-4 py-3 text-sm font-bold uppercase tracking-[0.2em] text-white transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? 'Saving...' : 'Save'}
          </button>
        </form>
      </section>
    </main>
  )
}
