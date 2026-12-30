const partners = [
  {
    name: "FocalPoint",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2.2" strokeDasharray="3 3" />
        <circle cx="12" cy="12" r="3" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Screentime",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm3.5 13.5-5-3V7h2v4.4l4 2.4Z" />
      </svg>
    ),
  },
  {
    name: "Segment",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path d="M12 3a9 9 0 1 0 9 9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="17" cy="7" r="2.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Shutterframe",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="12" cy="12" r="2.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Lightspeed",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <path d="M4 12a5 5 0 0 1 5-5h1v10H9a5 5 0 0 1-5-5Zm8 0a5 5 0 0 1 5-5h3v10h-3a5 5 0 0 1-5-5Z" />
      </svg>
    ),
  },
  {
    name: "Mastermail",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
        <rect x="9.5" y="2" width="5" height="5" rx="1" transform="rotate(45 12 4.5)" />
        <rect x="9.5" y="17" width="5" height="5" rx="1" transform="rotate(45 12 19.5)" />
        <rect x="2" y="9.5" width="5" height="5" rx="1" transform="rotate(45 4.5 12)" />
        <rect x="17" y="9.5" width="5" height="5" rx="1" transform="rotate(45 19.5 12)" />
      </svg>
    ),
  },
];

export default function LogoStrip() {
  return (
    <section
      aria-label="Trusted Partners"
      className="bg-[#0A2611] border-y border-white/10 py-7"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-center lg:justify-between gap-x-10 gap-y-5">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="flex items-center gap-2.5 text-white/85 hover:text-white transition-colors"
            >
              {partner.icon}
              <span className="text-sm sm:text-base font-semibold tracking-tight">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
