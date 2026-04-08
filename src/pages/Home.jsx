import { Link } from 'react-router-dom'

const features = [
  {
    title: 'Strength Training',
    description:
      'Build serious power with expert-designed lifting programs, progressive overload tracking, and a floor built for heavy work.',
    accent: 'from-orange-500 to-red-500',
  },
  {
    title: 'Cardio',
    description:
      'Push endurance with high-energy conditioning zones, interval sessions, and modern machines that keep every workout moving.',
    accent: 'from-cyan-500 to-blue-500',
  },
  {
    title: 'Nutrition',
    description:
      'Support every session with meal guidance, recovery-focused habits, and a sustainable nutrition approach that fits real life.',
    accent: 'from-emerald-500 to-lime-500',
  },
]

const activities = [
  {
    icon: '\u{1F3CB}\uFE0F',
    title: 'Weightlifting',
    description:
      'Build raw strength and dense muscle through progressive overload and disciplined lifting sessions. IronFit weight rooms are designed to challenge every level from beginner to elite.',
  },
  {
    icon: '\u{1F9D8}',
    title: 'Yoga',
    description:
      'Improve flexibility, joint control, and recovery with guided mobility-focused flows. Yoga sessions also sharpen mental focus and breathing control under stress.',
  },
  {
    icon: '\u{1F938}',
    title: 'CrossFit',
    description:
      'Push limits with high-intensity functional training that combines power, stamina, and athletic movement. Every class is structured to build resilience and competitive drive.',
  },
  {
    icon: '\u{1F4AA}',
    title: 'Calisthenics',
    description:
      'Master your own bodyweight through progressions in balance, control, and strength. Calisthenics builds an athletic foundation that transfers to every training style.',
  },
  {
    icon: '\u{1F3CA}',
    title: 'Swimming',
    description:
      'Train full-body endurance with low-impact cardio that is powerful yet joint-friendly. Pool sessions improve conditioning, breathing rhythm, and recovery capacity.',
  },
  {
    icon: '\u{1F3C3}',
    title: 'Sprinting',
    description:
      'Develop explosive speed, fast-twitch power, and next-level conditioning on the track. Sprint work teaches intensity, acceleration mechanics, and mental grit.',
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white dark:bg-gray-900 dark:text-white">
      <style>
        {`
          @keyframes dumbbellDrop {
            0% { transform: translateY(-220px) scale(0.92) rotate(-10deg); opacity: 0; }
            55% { transform: translateY(0) scale(1.04) rotate(2deg); opacity: 1; }
            72% { transform: translateY(-22px) scale(1.01) rotate(-1deg); }
            86% { transform: translateY(0) scale(1) rotate(0deg); }
            100% { transform: translateY(0) scale(1) rotate(0deg); opacity: 1; }
          }
          @keyframes sweatDrop {
            0% { transform: translateY(0) scale(0.8); opacity: 0; }
            35% { opacity: 0.9; }
            100% { transform: translateY(34px) scale(1); opacity: 0; }
          }
          .ironfit-dumbbell {
            animation: dumbbellDrop 1.4s cubic-bezier(0.21, 0.85, 0.24, 1) both;
          }
          .ironfit-sweat {
            animation: sweatDrop 1.5s ease-in infinite;
          }
          .ironfit-sweat-delay-1 { animation-delay: 0.2s; }
          .ironfit-sweat-delay-2 { animation-delay: 0.5s; }
          .ironfit-sweat-delay-3 { animation-delay: 0.85s; }
          .ironfit-hero-image-mask {
            mask-image: radial-gradient(circle at center, rgba(0,0,0,1) 48%, rgba(0,0,0,0.78) 66%, rgba(0,0,0,0.18) 84%, rgba(0,0,0,0) 100%);
            -webkit-mask-image: radial-gradient(circle at center, rgba(0,0,0,1) 48%, rgba(0,0,0,0.78) 66%, rgba(0,0,0,0.18) 84%, rgba(0,0,0,0) 100%);
          }
          .ironfit-dumbbell-cursor {
            cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cg fill='%23000' stroke='%23fff' stroke-width='1.5'%3E%3Crect x='3' y='12' width='4' height='8' rx='1'/%3E%3Crect x='8' y='11' width='3' height='10' rx='1'/%3E%3Crect x='12' y='14' width='8' height='4' rx='1'/%3E%3Crect x='21' y='11' width='3' height='10' rx='1'/%3E%3Crect x='25' y='12' width='4' height='8' rx='1'/%3E%3C/g%3E%3C/svg%3E") 16 16, auto;
          }
        `}
      </style>

      <section className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.22),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(59,130,246,0.18),_transparent_24%),linear-gradient(180deg,_#0a0a0a_0%,_#111827_100%)]">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:72px_72px] opacity-20" />
        <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-orange-500/20 blur-3xl" />
        <div className="pointer-events-none absolute right-10 top-16 h-40 w-40 rounded-full bg-cyan-500/15 blur-2xl" />
        <div className="pointer-events-none absolute bottom-12 left-10 h-44 w-44 rounded-full bg-orange-400/10 blur-2xl" />

        <div className="relative mx-auto flex min-h-[680px] max-w-7xl items-center justify-between gap-8 px-6 py-24 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full border border-orange-400/30 bg-orange-500/10 px-4 py-1 text-sm font-semibold uppercase tracking-[0.24em] text-orange-300">
              IronFit Performance Club
            </span>

            <h1 className="mt-8 max-w-2xl text-6xl font-black uppercase leading-none tracking-tight text-white xl:text-7xl">
              Train Hard.
              <span className="block text-orange-400">Live Strong.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-300 lg:text-xl">
              IronFit is a high-performance gym experience built for disciplined training, smarter recovery,
              and results you can feel on and off the floor.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/signup"
                className="inline-flex items-center rounded-full bg-orange-500 px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-white transition hover:bg-orange-400"
              >
                Join IronFit
              </Link>
              <Link
                to="/equipment"
                className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-gray-100 transition hover:border-white/40 hover:bg-white/10"
              >
                Explore Equipment
              </Link>
            </div>
          </div>

          <div className="relative hidden h-[400px] w-[400px] items-center justify-center lg:flex">
            <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-orange-500/20 to-transparent blur-3xl" />
            <div className="ironfit-dumbbell ironfit-hero-image-mask relative h-[400px] w-[400px] overflow-hidden rounded-[2.2rem] shadow-[0_30px_65px_rgba(0,0,0,0.45)]">
              <img
                src="https://images.unsplash.com/photo-1562771242-a02d9090c90c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fGR1bWJiZWxsc3xlbnwwfHwwfHx8MA%3D%3D"
                alt="Dumbbells on gym floor"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/65" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="mb-14 flex max-w-3xl items-end justify-between gap-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-300">Core Focus</p>
            <h2 className="mt-4 text-4xl font-black uppercase tracking-tight text-white">
              Everything You Need To Perform
            </h2>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className={`group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.35)] transition hover:-translate-y-1 hover:border-white/20 ${
                feature.title === 'Strength Training' ? 'ironfit-dumbbell-cursor' : ''
              }`}
            >
              <div className={`h-1 w-24 rounded-full bg-gradient-to-r ${feature.accent}`} />
              <h3 className="mt-8 text-2xl font-bold uppercase tracking-wide text-white">{feature.title}</h3>
              <p className="mt-5 text-base leading-8 text-gray-300">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-300">IronFit Activities</p>
          <h2 className="mt-4 text-4xl font-black uppercase tracking-tight text-white">Find Your Discipline</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {activities.map((activity) => (
            <article
              key={activity.title}
              className={`group rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-7 transition duration-300 hover:scale-[1.02] hover:border-orange-300/40 hover:shadow-[0_0_35px_rgba(249,115,22,0.22)] ${
                activity.title === 'Weightlifting' ? 'ironfit-dumbbell-cursor' : ''
              }`}
            >
              <div className="mb-5 flex justify-center text-5xl">{activity.icon}</div>
              <h3 className="text-center text-2xl font-bold uppercase tracking-wide text-white">{activity.title}</h3>
              <p className="mt-4 text-center text-sm leading-7 text-gray-300">{activity.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
