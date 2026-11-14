export default function Header({ onReport }) {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
            <rect width="32" height="32" rx="6" className="fill-ink" />
            <path
              d="M9 8h10l5 5v11H9z"
              fill="none"
              strokeWidth="2"
              strokeLinejoin="round"
              className="stroke-surface"
            />
            <circle cx="15" cy="17" r="3.5" fill="none" strokeWidth="2" className="stroke-signal" />
            <path d="M17.5 19.5l3 3" strokeWidth="2" strokeLinecap="round" className="stroke-signal" />
          </svg>
          FindIt
        </a>

        <div className="flex gap-2">
          <button type="button" className="btn-secondary" onClick={() => onReport("found")}>
            Report found
          </button>
          <button type="button" className="btn-primary" onClick={() => onReport("lost")}>
            Report lost
          </button>
        </div>
      </div>
    </header>
  );
}
