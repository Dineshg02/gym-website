import { useEffect, useState } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase/config'

export default function Equipment() {
  const [equipmentList, setEquipmentList] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchEquipment = async () => {
      setLoading(true)
      setError('')

      try {
        const snapshot = await getDocs(collection(db, 'equipment'))
        const items = snapshot.docs.map((docItem) => ({
          id: docItem.id,
          ...docItem.data(),
        }))
        setEquipmentList(items)
      } catch (fetchError) {
        console.error('Failed to fetch equipment:', fetchError)
        setError('Could not load equipment right now.')
      } finally {
        setLoading(false)
      }
    }

    fetchEquipment()
  }, [])

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(249,115,22,0.15),_transparent_28%),linear-gradient(180deg,_#030712_0%,_#111827_100%)] px-4 py-10 sm:px-6">
      <style>
        {`
          .ironfit-dumbbell-cursor {
            cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cg fill='%23000' stroke='%23fff' stroke-width='1.5'%3E%3Crect x='3' y='12' width='4' height='8' rx='1'/%3E%3Crect x='8' y='11' width='3' height='10' rx='1'/%3E%3Crect x='12' y='14' width='8' height='4' rx='1'/%3E%3Crect x='21' y='11' width='3' height='10' rx='1'/%3E%3Crect x='25' y='12' width='4' height='8' rx='1'/%3E%3C/g%3E%3C/svg%3E") 16 16, auto;
          }
        `}
      </style>
      <section className="mx-auto max-w-7xl">
        <header className="mb-10 rounded-[2rem] border border-white/10 bg-gray-950/70 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-orange-300">IronFit</p>
          <h1 className="mt-3 text-4xl font-black uppercase tracking-tight text-white">Equipment</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-300">
            Train with quality gear designed for strength, endurance, and progress.
          </p>
          {error && <p className="mt-4 text-sm text-red-300">{error}</p>}
        </header>

        {loading ? (
          <div className="rounded-3xl border border-white/10 bg-gray-950/70 p-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-300">Loading Equipment...</p>
          </div>
        ) : equipmentList.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-gray-950/70 p-10 text-center">
            <p className="text-lg font-medium text-gray-200">No equipment added yet</p>
          </div>
        ) : (
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {equipmentList.map((item) => (
              <article
                key={item.id}
                className="ironfit-dumbbell-cursor overflow-hidden rounded-3xl border border-white/10 bg-gray-950/75 transition hover:-translate-y-1 hover:border-orange-300/40"
              >
                <div className="h-52 w-full bg-gray-900">
                  {item.image || item.imageUrl ? (
                    <img
                      src={item.image || item.imageUrl}
                      alt={item.name || 'Equipment image'}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
                      No Image
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <h2 className="text-2xl font-bold uppercase tracking-tight text-white">
                    {item.name || 'Unnamed Equipment'}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-gray-300">{item.description || 'No description provided.'}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
