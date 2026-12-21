/**
 * Decorative hero background: aurora colour glows, orbit rings behind the
 * image, flowing lines, a dot field and small engineering marks.
 * Purely visual, so everything is aria-hidden and pointer-events-none.
 */
export function HeroBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Base wash */}
      <div className="absolute inset-0 bg-linear-to-br from-white via-[#f3f7ff] to-[#e8f0ff]" />

      {/* Aurora glows (brand blue, cyan, indigo, and the logo's orange) */}
      <div className="animate-drift-a absolute -top-48 -left-40 h-[38rem] w-[38rem] rounded-full bg-primary/45 blur-[110px]" />
      <div className="animate-drift-b absolute top-[8%] right-[-12rem] h-[34rem] w-[34rem] rounded-full bg-cyan-300/55 blur-[110px]" />
      <div className="animate-drift-c absolute bottom-[-14rem] left-[30%] h-[32rem] w-[40rem] rounded-full bg-indigo-400/35 blur-[120px]" />
      <div className="animate-drift-b absolute bottom-[18%] left-[18%] h-72 w-72 rounded-full bg-orange-300/40 blur-[100px]" />

      {/* Fine grid, faded towards the edges */}
      <div className="hero-grid absolute inset-0 opacity-70" />

      {/* Dot field, top left */}
      <svg
        className="absolute top-28 left-[3%] hidden h-40 w-56 text-primary/35 lg:block"
        fill="none"
      >
        <defs>
          <pattern
            id="hero-dots"
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.6" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-dots)" />
      </svg>

      {/* Orbit rings centred behind the image column */}
      <div className="absolute top-[58%] left-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 lg:top-1/2 lg:left-[74%] lg:h-[60rem] lg:w-[60rem]">
        <svg viewBox="0 0 800 800" className="h-full w-full" fill="none">
          <defs>
            <linearGradient id="ring-stroke" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#237be9" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#22d3ee" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#f97316" stopOpacity="0.35" />
            </linearGradient>
          </defs>
          <circle
            cx="400"
            cy="400"
            r="390"
            stroke="url(#ring-stroke)"
            strokeWidth="1"
          />
          <circle
            cx="400"
            cy="400"
            r="300"
            stroke="url(#ring-stroke)"
            strokeWidth="1"
          />
          <circle
            cx="400"
            cy="400"
            r="210"
            stroke="url(#ring-stroke)"
            strokeWidth="1"
            opacity="0.7"
          />
        </svg>
        <svg
          viewBox="0 0 800 800"
          className="animate-spin-slow absolute inset-0 h-full w-full"
          fill="none"
        >
          <circle
            cx="400"
            cy="400"
            r="345"
            stroke="#237be9"
            strokeOpacity="0.35"
            strokeWidth="1.5"
            strokeDasharray="2 10"
            strokeLinecap="round"
          />
          <circle cx="400" cy="55" r="5" fill="#237be9" />
          <circle cx="400" cy="55" r="12" fill="#237be9" fillOpacity="0.15" />
          <circle cx="745" cy="400" r="4" fill="#f97316" />
          <circle cx="156" cy="644" r="3.5" fill="#22d3ee" />
        </svg>
      </div>

      {/* Flowing lines along the bottom */}
      <svg
        className="absolute inset-x-0 bottom-0 h-[45%] w-full"
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id="road" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#237be9" stopOpacity="0" />
            <stop offset="35%" stopColor="#237be9" stopOpacity="0.4" />
            <stop offset="70%" stopColor="#22d3ee" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M-40 ${330 - i * 22} C 320 ${200 - i * 30}, 640 ${420 - i * 18}, 980 ${250 - i * 26} S 1380 ${120 - i * 12}, 1500 ${170 - i * 20}`}
            stroke="url(#road)"
            strokeWidth={i === 2 ? 1.6 : 1}
            opacity={1 - i * 0.14}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      {/* Engineering marks */}
      {[
        "top-[22%] left-[46%]",
        "top-[72%] left-[8%]",
        "bottom-[14%] right-[6%]",
        "top-[14%] right-[38%]",
      ].map((position) => (
        <svg
          key={position}
          className={`absolute h-4 w-4 text-primary/50 ${position}`}
          viewBox="0 0 16 16"
          fill="none"
        >
          <path
            d="M8 1v14M1 8h14"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      ))}
    </div>
  );
}
