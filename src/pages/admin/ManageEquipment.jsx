import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { onAuthStateChanged } from 'firebase/auth'
import { addDoc, collection, deleteDoc, doc, getDoc, getDocs } from 'firebase/firestore'
import { auth, db } from '../../firebase/config'

export default function ManageEquipment() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [equipment, setEquipment] = useState([])
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [imageUrl, setImageUrl] = useState('')

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setLoading(true)
      setError('')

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

        const equipmentSnapshot = await getDocs(collection(db, 'equipment'))
        const equipmentData = equipmentSnapshot.docs.map((item) => ({
          id: item.id,
          ...item.data(),
        }))
        setEquipment(equipmentData)
      } catch (fetchError) {
        console.error('Failed to load equipment:', fetchError)
        setError('Could not load equipment right now.')
      } finally {
        setLoading(false)
      }
    })

    return () => unsubscribe()
  }, [navigate])

  const handleAddEquipment = async (event) => {
    event.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      const newItem = {
        name,
        description,
        image: imageUrl,
      }
      const docRef = await addDoc(collection(db, 'equipment'), newItem)
      setEquipment((prev) => [...prev, { id: docRef.id, ...newItem }])
      setName('')
      setDescription('')
      setImageUrl('')
    } catch (addError) {
      console.error('Failed to add equipment:', addError)
      setError('Failed to add equipment.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeleteEquipment = async (id) => {
    try {
      await deleteDoc(doc(db, 'equipment', id))
      setEquipment((prev) => prev.filter((item) => item.id !== id))
    } catch (deleteError) {
      console.error('Failed to delete equipment:', deleteError)
      setError('Failed to delete equipment.')
    }
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-950 px-4">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-300">Loading Equipment...</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(249,115,22,0.16),_transparent_30%),linear-gradient(180deg,_#030712_0%,_#111827_100%)] px-4 py-10 sm:px-6">
      <section className="mx-auto max-w-6xl rounded-[2rem] border border-white/10 bg-gray-950/80 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur lg:p-8">
        <header className="border-b border-white/10 pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-300">IronFit Admin</p>
          <h1 className="mt-3 text-4xl font-black uppercase tracking-tight text-white">Manage Equipment</h1>
          {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
        </header>

        <form className="mt-7 grid gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:grid-cols-2" onSubmit={handleAddEquipment}>
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-200">
              Name
            </label>
            <input
              id="name"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-gray-900 px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-orange-400"
              placeholder="Equipment name"
            />
          </div>

          <div>
            <label htmlFor="imageUrl" className="mb-2 block text-sm font-medium text-gray-200">
              Image URL
            </label>
            <input
              id="imageUrl"
              required
              value={imageUrl}
              onChange={(event) => setImageUrl(event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-gray-900 px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-orange-400"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="description" className="mb-2 block text-sm font-medium text-gray-200">
              Description
            </label>
            <textarea
              id="description"
              required
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={4}
              className="w-full rounded-2xl border border-white/10 bg-gray-900 px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-orange-400"
              placeholder="Equipment description"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="md:col-span-2 w-full rounded-2xl bg-orange-500 px-4 py-3 text-sm font-bold uppercase tracking-[0.2em] text-white transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Adding...' : 'Add Equipment'}
          </button>
        </form>

        <div className="mt-8 space-y-4">
          {equipment.map((item) => (
            <article
              key={item.id}
              className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:flex-row md:items-center md:justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="h-20 w-20 overflow-hidden rounded-2xl bg-gray-900">
                  {item.image ? (
                    <img src={item.image} alt={item.name || 'Equipment'} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-xs text-gray-500">No Image</div>
                  )}
                </div>
                <div>
                  <h2 className="text-xl font-bold uppercase tracking-tight text-white">{item.name || 'Unnamed Equipment'}</h2>
                  <p className="mt-1 max-w-2xl text-sm text-gray-300">{item.description || 'No description provided.'}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleDeleteEquipment(item.id)}
                className="rounded-full border border-red-300/30 bg-red-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-red-200 transition hover:bg-red-500/20"
              >
                Delete
              </button>
            </article>
          ))}
          {equipment.length === 0 && <p className="text-sm text-gray-400">No equipment found.</p>}
        </div>
      </section>
    </main>
  )
}
