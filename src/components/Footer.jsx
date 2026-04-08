export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-gray-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3 lg:px-8">
        <div>
          <p className="text-2xl font-black uppercase tracking-[0.18em] text-white">IronFit</p>
          <p className="mt-3 max-w-sm text-sm leading-7 text-gray-300">
            Built for discipline, strength, and consistency in every rep.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-300">Contact</p>
          <ul className="mt-4 space-y-3 text-sm text-gray-300">
            <li>{'\u{1F4CD}'} 123 IronFit Street, Chennai, India</li>
            <li>{'\u{1F4DE}'} +91 28765 43210</li>
            <li>{'\u{1F4E7}'} contact@ironfit.com</li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-300">Follow Us</p>
          <div className="mt-4 flex items-center gap-3">
            <a
              href="#"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.03] text-gray-200 transition hover:border-orange-400 hover:text-orange-300"
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="#"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.03] text-gray-200 transition hover:border-orange-400 hover:text-orange-300"
              aria-label="Discord"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                <path d="M19.6 5.4a16.3 16.3 0 0 0-4-1.2l-.2.4c1.3.3 2.4.8 3.5 1.5a12.5 12.5 0 0 0-13.8 0c1.1-.7 2.2-1.2 3.5-1.5l-.2-.4a16.3 16.3 0 0 0-4 1.2C2.2 8.7 1.7 12 1.8 15.2a16 16 0 0 0 4.9 2.4l1.1-1.7c-.6-.2-1.2-.5-1.8-.9l.4-.3c3.5 1.6 7.7 1.6 11.2 0l.4.3c-.6.4-1.2.7-1.8.9l1.1 1.7a16 16 0 0 0 4.9-2.4c.2-3.2-.4-6.5-2.6-9.8zM9.2 13.6c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8c1 0 1.7.8 1.6 1.8 0 1-.7 1.8-1.6 1.8zm5.6 0c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8c1 0 1.7.8 1.6 1.8 0 1-.7 1.8-1.6 1.8z" />
              </svg>
            </a>
            <a
              href="#"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.03] text-gray-200 transition hover:border-orange-400 hover:text-orange-300"
              aria-label="X"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                <path d="M18.9 3h2.7l-6 6.8L22.7 21h-5.6l-4.4-5.8L7.6 21H4.9l6.4-7.3L1.3 3h5.8l4 5.2L18.9 3zm-1 16.3h1.5L6.2 4.6H4.6z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
