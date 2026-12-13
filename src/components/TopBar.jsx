export default function TopBar() {
  const now = new Date();
  const dateLabel = now.toLocaleDateString([], {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  const timeLabel = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

  return (
    <header className="flex shrink-0 items-center justify-between gap-4 border-b border-primary/5 bg-white/80 px-5 py-3.5 backdrop-blur-md">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent">
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="h-5 w-5">
              <path d="M1 7h13v10H1zM14 10h4l3 3v4h-7V10z" strokeLinejoin="round" />
              <circle cx="5.5" cy="17.5" r="1.5" />
              <circle cx="18.5" cy="17.5" r="1.5" />
            </svg>
          </span>
          <div>
            <p className="text-base font-extrabold tracking-tight text-primary">RouteWise</p>
            <p className="hidden text-[10px] font-medium uppercase tracking-wider text-secondary sm:block">
              Weather-aware routing
            </p>
          </div>
        </div>

        <div className="hidden items-center gap-3 text-sm text-secondary md:flex">
          <span className="inline-flex items-center gap-2 rounded-full bg-cream px-3 py-1.5 font-semibold text-primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 text-accent">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M4.2 4.2l1.4 1.4m12.8 12.8 1.4 1.4M2 12h2m16 0h2M4.2 19.8l1.4-1.4m12.8-12.8 1.4-1.4" strokeLinecap="round" />
            </svg>
            72°F Partly Cloudy
          </span>
          <span>
            {dateLabel} · {timeLabel}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-primary/8 bg-surface text-secondary transition hover:text-primary"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
            <path d="M6 9a6 6 0 1 1 12 0c0 7 3 7 3 7H3s3 0 3-7" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10 19a2 2 0 0 0 4 0" strokeLinecap="round" />
          </svg>
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
        </button>
        <div className="flex items-center gap-2.5 rounded-xl border border-primary/8 bg-surface py-1 pl-1 pr-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-xs font-bold text-white">
            SW
          </span>
          <span className="hidden text-sm font-semibold text-primary sm:inline">Syed Wasiq</span>
        </div>
      </div>
    </header>
  );
}
