export interface SocialLinkItem {
  id: "facebook" | "instagram" | "youtube" | "linkedin" | "twitter" | "telegram";
  label: string;
  href: string;
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: "facebook",
    label: "Skylark Computer on Facebook",
    href: "https://facebook.com/skylarkcomputer",
  },
  {
    id: "instagram",
    label: "Skylark Computer on Instagram",
    href: "https://instagram.com/skylarkcomputer",
  },
  {
    id: "youtube",
    label: "Skylark Computer on YouTube",
    href: "https://youtube.com/@skylarkcomputer",
  },
  {
    id: "linkedin",
    label: "Skylark Computer on LinkedIn",
    href: "https://linkedin.com/company/skylark-computer",
  },
  {
    id: "twitter",
    label: "Skylark Computer on X",
    href: "https://x.com/skylarkcomputer",
  },
  {
    id: "telegram",
    label: "Skylark Computer on Telegram",
    href: "https://t.me/skylarkcomputer",
  },
];
