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
  variant?: "light" | "dark";
}

export function CompanyLogoMarquee({
  fadeBgClass = "from-[#060E1F]",
  variant = "dark",
}: CompanyLogoMarqueeProps) {
  const repeatedLogos = [...COMPANY_LOGOS, ...COMPANY_LOGOS];

  return (
    <div className="group relative w-full overflow-hidden py-2">
      <div
        className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r ${fadeBgClass} to-transparent sm:w-16`}
        aria-hidden="true"
      />
      <div
        className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l ${fadeBgClass} to-transparent sm:w-16`}
        aria-hidden="true"
      />

      <div className="animate-logo-marquee flex items-center gap-4 px-2 group-hover:[animation-play-state:paused]">
        {repeatedLogos.map((company, idx) => (
          <div
            key={`${company.name}-${idx}`}
            className={`flex h-14 w-36 shrink-0 items-center justify-center rounded-xl bg-white px-4 py-2.5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#C89B3C]/65 hover:shadow-lg sm:h-16 sm:w-44 sm:px-5 sm:py-3 ${
              variant === "dark"
                ? "border border-[#C89B3C]/25 shadow-[0_6px_18px_rgba(0,0,0,0.38)]"
                : "border border-[#E3E0D8] shadow-card"
            }`}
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
