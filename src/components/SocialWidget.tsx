type SocialLink = {
  name: string;
  href: string;
  icon: JSX.Element;
};

const socialLinks: SocialLink[] = [
  {
    name: 'Messenger',
    href: 'https://www.facebook.com/messages/e2ee/t/100009380736635',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 sm:h-6 sm:w-6">
        <path d="M12 2C6.48 2 2 6.14 2 11.25c0 2.9 1.44 5.49 3.7 7.19V22l3.38-1.86c.9.25 1.87.38 2.92.38 5.52 0 10-4.14 10-9.27C22 6.14 17.52 2 12 2Zm1.02 12.47-2.55-2.72-4.98 2.72 5.48-5.82 2.62 2.72 4.9-2.72-5.47 5.82Z" />
      </svg>
    ),
  },
  {
    name: 'Zalo',
    href: 'https://zalo.me/0398519485',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 sm:h-6 sm:w-6">
        <path d="M12 2C6.48 2 2 6.14 2 11.25c0 2.86 1.4 5.42 3.6 7.12-.12.98-.46 2.36-1.35 3.5a.4.4 0 0 0 .43.63c1.5-.4 3.13-1.16 4.24-1.78 1 .27 2.06.4 3.08.4 5.52 0 10-4.14 10-9.27C22 6.14 17.52 2 12 2Z" />
        <text x="12" y="15.2" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0C0C0C">
          Z
        </text>
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/kaywebsite',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5 sm:h-6 sm:w-6">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/84867779711',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 sm:h-6 sm:w-6">
        <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.36 5.07L2 22l5.1-1.34A9.94 9.94 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2Zm5.2 14.15c-.22.62-1.29 1.19-1.78 1.24-.46.05-.9.24-3.03-.63-2.56-1.05-4.2-3.63-4.33-3.8-.13-.17-1.03-1.37-1.03-2.62 0-1.24.65-1.85.88-2.1.22-.25.5-.31.66-.31.17 0 .33 0 .48.01.15.01.36-.06.56.43.22.55.74 1.9.8 2.04.06.14.1.31.02.5-.08.19-.13.31-.26.47-.13.16-.27.35-.39.47-.13.13-.26.27-.11.53.15.26.66 1.1 1.42 1.78.98.87 1.8 1.15 2.06 1.28.26.13.41.11.57-.06.15-.17.65-.75.83-1.01.17-.26.34-.22.57-.13.23.08 1.46.69 1.71.82.25.13.42.19.48.3.06.11.06.62-.16 1.24Z" />
      </svg>
    ),
  },
  {
    name: 'X',
    href: 'https://x.com/Kay03014886',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 sm:h-6 sm:w-6">
        <path d="M4 3h4.3l4.06 5.44L17.1 3H20l-6.2 7.6L20.5 21h-4.3l-4.5-6.03L6.6 21H3.7l6.65-8.15L4 3Z" />
      </svg>
    ),
  },
];

export default function SocialWidget() {
  return (
    <div className="fixed right-3 top-1/2 z-50 flex -translate-y-1/2 flex-col gap-2.5 sm:right-5 sm:gap-3">
      {socialLinks.map((link) => (
        <a
          key={link.name}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.name}
          className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#D7E2EA] bg-[#0C0C0C]/80 text-[#D7E2EA] backdrop-blur-sm transition-transform duration-200 hover:scale-110 hover:bg-[#D7E2EA]/10 sm:h-12 sm:w-12"
        >
          {link.icon}
        </a>
      ))}
    </div>
  );
}
