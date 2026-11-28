export default function Header({ onReport, darkMode, onToggleDarkMode }) {
  const themeLabel = darkMode ? "Switch to light mode" : "Switch to dark mode";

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
          <button
            type="button"
            className="btn-secondary size-9 shrink-0 p-0"
            onClick={onToggleDarkMode}
            aria-label={themeLabel}
            title={themeLabel}
          >
            {darkMode ? (
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z" strokeLinejoin="round" />
              </svg>
            )}
          </button>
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
