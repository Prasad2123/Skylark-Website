import { SOCIAL_LINKS } from "@/data/socialLinks";

interface SocialLinksProps {
  variant?: "dark" | "light";
}

export function SocialLinks({ variant = "light" }: SocialLinksProps) {
  const headingColor = variant === "dark" ? "text-slate-100" : "text-[#0A162E]";

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className={`text-sm font-semibold ${headingColor}`}>
        Let&apos;s get social :
      </span>
      <div className="flex flex-wrap items-center gap-2.5">
        {SOCIAL_LINKS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full shadow-sm transition-transform duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#C89B3C]/50"
          >
            {item.id === "facebook" && (
              <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
                <circle cx="18" cy="18" r="18" fill="#1877F2" />
                <path
                  d="M22.2 18.8l.6-3.9h-3.7v-2.5c0-1.1.5-2.1 2.2-2.1h1.7V7s-1.5-.3-3-.3c-3.1 0-5.1 1.9-5.1 5.2v3H11.6v3.9h3.3V28h4.2v-9.2h3.1z"
                  fill="#FFFFFF"
                />
              </svg>
            )}

            {item.id === "instagram" && (
              <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
                <defs>
                  <linearGradient
                    id="ig-brand-grad"
                    x1="0%"
                    y1="100%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#FD5949" />
                    <stop offset="45%" stopColor="#D6249F" />
                    <stop offset="100%" stopColor="#285AEB" />
                  </linearGradient>
                </defs>
                <circle cx="18" cy="18" r="18" fill="url(#ig-brand-grad)" />
                <rect
                  x="10.5"
                  y="10.5"
                  width="15"
                  height="15"
                  rx="4.2"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.9"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="3.5"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.9"
                />
                <circle cx="22.4" cy="13.6" r="1.1" fill="#FFFFFF" />
              </svg>
            )}

            {item.id === "youtube" && (
              <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
                <circle cx="18" cy="18" r="18" fill="#FF0000" />
                <path
                  d="M26.5 14.3a2.3 2.3 0 00-1.6-1.6C23.5 12.3 18 12.3 18 12.3s-5.5 0-6.9.4a2.3 2.3 0 00-1.6 1.6c-.4 1.4-.4 4.2-.4 4.2s0 2.8.4 4.2a2.3 2.3 0 001.6 1.6c1.4.4 6.9.4 6.9.4s5.5 0 6.9-.4a2.3 2.3 0 001.6-1.6c.4-1.4.4-4.2.4-4.2s0-2.8-.4-4.2z"
                  fill="#FFFFFF"
                />
                <polygon points="16.2,15.8 21,18.5 16.2,21.2" fill="#FF0000" />
              </svg>
            )}

            {item.id === "linkedin" && (
              <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
                <circle cx="18" cy="18" r="18" fill="#0A66C2" />
                <circle cx="12.5" cy="12.6" r="1.5" fill="#FFFFFF" />
                <rect x="11.2" y="15.4" width="2.6" height="9.2" fill="#FFFFFF" />
                <path
                  d="M16.2 15.4h2.5v1.3c.5-.8 1.5-1.5 3-1.5 2.6 0 3.7 1.6 3.7 4.2v5.2h-2.6v-4.6c0-1.4-.4-2.3-1.6-2.3-1.1 0-2 .8-2 2.3v4.6h-2.6v-9.2z"
                  fill="#FFFFFF"
                />
              </svg>
            )}

            {item.id === "twitter" && (
              <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
                <circle cx="18" cy="18" r="18" fill="#1DA1F2" />
                <path
                  d="M26 12.8c-.6.3-1.2.4-1.9.5.7-.4 1.2-1 1.4-1.8-.6.4-1.3.6-2.1.8-.6-.6-1.5-1-2.4-1-1.8 0-3.3 1.5-3.3 3.3 0 .3 0 .5.1.8-2.7-.1-5.1-1.4-6.7-3.4-.3.5-.4 1-.4 1.7 0 1.1.6 2.1 1.5 2.7-.5 0-1-.2-1.5-.4v.1c0 1.6 1.1 2.9 2.6 3.2-.3.1-.6.1-.9.1-.2 0-.4 0-.6-.1.4 1.3 1.6 2.3 3.1 2.3-1.1.9-2.5 1.4-4.1 1.4-.3 0-.5 0-.8 0 1.4.9 3.1 1.5 5 1.5 6 0 9.3-5 9.3-9.3v-.4c.6-.5 1.2-1.1 1.6-1.7z"
                  fill="#FFFFFF"
                />
              </svg>
            )}

            {item.id === "telegram" && (
              <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
                <circle cx="18" cy="18" r="18" fill="#229ED9" />
                <path
                  d="M25.6 11.4L9.8 17.5c-1.1.4-1.1 1-.2 1.3l4.1 1.3 9.4-5.9c.4-.3.8-.1.5.2l-7.6 6.9-.3 4.2c.4 0 .6-.2.8-.4l2-1.9 4.1 3c.8.4 1.3.2 1.5-.7l2.7-12.7c.3-1.1-.4-1.6-1.2-1.2z"
                  fill="#FFFFFF"
                />
              </svg>
            )}
          </a>
        ))}
      </div>
    </div>
  );
}
