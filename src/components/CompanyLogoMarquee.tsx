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
  variant?: "light" | "dark";
}

export function CompanyLogoMarquee({
  variant = "dark",
}: CompanyLogoMarqueeProps) {
  const repeatedLogos = [...COMPANY_LOGOS, ...COMPANY_LOGOS];

  return (
    <div className="group relative w-full overflow-hidden py-1">
      <div className="animate-logo-marquee flex items-center gap-4 group-hover:[animation-play-state:paused]">
        {repeatedLogos.map((company, idx) => (
          <div
            key={`${company.name}-${idx}`}
            className={`flex h-14 w-36 shrink-0 items-center justify-center rounded-md bg-white px-4 py-2.5 transition-colors duration-150 hover:border-[#B88928] sm:h-16 sm:w-44 sm:px-5 sm:py-3 ${
              variant === "dark"
                ? "border border-[#23334F]"
                : "border border-[#DDDAD2]"
            }`}
          >
            <img
              src={company.src}
              alt={company.name}
              loading="lazy"
              className="h-7 w-auto max-w-[116px] object-contain sm:h-8"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
