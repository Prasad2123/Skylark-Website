interface CompanyLogoItem {
  name: string;
  src: string;
}

const COMPANY_LOGOS: CompanyLogoItem[] = [
  { name: "TCS", src: "/logos/tcs.svg" },
  { name: "Infosys", src: "/logos/infosys.svg" },
  { name: "Capgemini", src: "/logos/capgemini.svg" },
  { name: "Persistent Systems", src: "/logos/persistent.svg" },
  { name: "Cognizant", src: "/logos/cognizant.svg" },
  { name: "Wipro", src: "/logos/wipro.svg" },
  { name: "Accenture", src: "/logos/accenture.svg" },
];

interface CompanyLogoMarqueeProps {
  fadeBgClass?: string;
}

export function CompanyLogoMarquee({
  fadeBgClass = "from-cream",
}: CompanyLogoMarqueeProps) {
  const repeatedLogos = [...COMPANY_LOGOS, ...COMPANY_LOGOS];

  return (
    <div className="group relative w-full overflow-hidden py-2">
      {/* Subtle Left/Right Edge Fade Masks */}
      <div
        className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r ${fadeBgClass} to-transparent sm:w-14`}
        aria-hidden="true"
      />
      <div
        className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l ${fadeBgClass} to-transparent sm:w-14`}
        aria-hidden="true"
      />

      <div className="animate-logo-marquee flex items-center gap-4 px-2 group-hover:[animation-play-state:paused]">
        {repeatedLogos.map((company, idx) => (
          <div
            key={`${company.name}-${idx}`}
            className="flex h-16 w-40 shrink-0 items-center justify-center rounded-xl border border-[#E5E0D8] bg-white px-5 py-3 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#0B1B32]/25 hover:shadow-md sm:w-44"
          >
            <img
              src={company.src}
              alt={company.name}
              loading="lazy"
              className="h-7 w-auto max-w-[116px] object-contain transition-transform duration-300 hover:scale-105 sm:h-8"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
