import { Link } from 'react-router-dom'

const values = [
  {
    title: 'Community',
    description:
      'We build an environment where members support each other, celebrate wins, and stay accountable together.',
    icon: (
      <svg className="h-6 w-6 text-orange-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M17 20h5v-1a4 4 0 00-5-3.87M17 20H7m10 0v-1a4 4 0 00-.88-2.5M7 20H2v-1a4 4 0 015-3.87M7 20v-1c0-.9.3-1.73.82-2.4M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: 'Discipline',
    description:
      'IronFit is built on consistency, intentional training, and daily habits that create long-term strength.',
    icon: (
      <svg className="h-6 w-6 text-orange-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 5h6m-7 4h8m-9 4h10m-4 4h1m-9 0h4M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z" />
      </svg>
    ),
  },
  {
    title: 'Results',
    description:
      'Every program, coach, and session is focused on measurable progress you can feel inside and outside the gym.',
    icon: (
      <svg className="h-6 w-6 text-orange-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M4 14l5-5 4 4 7-7M4 20h16" />
      </svg>
    ),
  },
]

export default function About() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(249,115,22,0.17),_transparent_30%),linear-gradient(180deg,_#030712_0%,_#111827_100%)] px-4 py-10 sm:px-6">
      <section className="mx-auto max-w-6xl rounded-[2rem] border border-white/10 bg-gray-950/75 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur lg:p-10">
        <header className="border-b border-white/10 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-300">Who We Are</p>
          <h1 className="mt-3 text-5xl font-black uppercase tracking-tight text-white">About IronFit</h1>
          <p className="mt-5 max-w-3xl text-sm leading-8 text-gray-300">
            IronFit exists to help everyday people train with purpose, build confidence, and create stronger lives
            through a culture of effort, coaching, and consistency.
          </p>
        </header>

        <section className="mt-10">
          <h2 className="text-2xl font-bold uppercase tracking-wide text-white">Our Values</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.title}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-orange-300/40"
              >
                <div className="mb-5 inline-flex rounded-2xl border border-orange-300/30 bg-orange-500/10 p-3">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold uppercase tracking-wide text-white">{value.title}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-300">{value.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-3xl border border-white/10 bg-gray-900/70 p-8 text-center">
          <h2 className="text-3xl font-black uppercase tracking-tight text-white">Ready To Join IronFit?</h2>
          <p className="mt-3 text-sm text-gray-300">Create your account and start training with our community today.</p>
          <Link
            to="/signup"
            className="mt-6 inline-flex rounded-full bg-orange-500 px-8 py-3 text-sm font-bold uppercase tracking-[0.2em] text-white transition hover:bg-orange-400"
          >
            Join Now
          </Link>
        </section>
      </section>
    </main>
  )
}
