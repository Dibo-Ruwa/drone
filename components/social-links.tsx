type SocialNetwork = "facebook" | "x" | "instagram" | "linkedin";

type SocialLinksProps = {
  className?: string;
  onLinkClick?: () => void;
};

const socialLinks: { name: string; href: string; network: SocialNetwork }[] = [
  {
    name: "Facebook",
    href: "https://web.facebook.com/people/Dibo-Ruwa/100091340989617/",
    network: "facebook",
  },
  {
    name: "X",
    href: "https://twitter.com/DiboRuwa",
    network: "x",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/diboruwa/",
    network: "instagram",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/dibo-ruwa",
    network: "linkedin",
  },
];

function SocialIcon({ network }: { network: SocialNetwork }) {
  switch (network) {
    case "facebook":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M13.4 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.7V10H7v3h2.5v8h3.9z" />
        </svg>
      );
    case "x":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M18.9 1.2h3.7l-8.1 9.2 9.5 12.5h-7.4l-5.8-7.6-6.6 7.6H.5l8.6-9.8L0 1.2h7.6l5.2 6.9zm-1.3 19.5h2L6.5 3.2H4.3z" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          focusable="false"
        >
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle
            cx="12"
            cy="12"
            r="4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
        </svg>
      );
    case "linkedin":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
        </svg>
      );
  }
}

export default function SocialLinks({
  className = "",
  onLinkClick,
}: SocialLinksProps) {
  return (
    <div
      className={`social-links ${className}`.trim()}
      role="group"
      aria-label="Follow Diboruwa"
    >
      {socialLinks.map((link) => (
        <a
          href={link.href}
          key={link.network}
          aria-label={`Diboruwa on ${link.name}`}
          onClick={onLinkClick}
        >
          <SocialIcon network={link.network} />
        </a>
      ))}
    </div>
  );
}
