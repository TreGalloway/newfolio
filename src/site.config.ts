// Edit this file to re-label the entire site. Header, Footer, the homepage
// and SEO defaults all read from here instead of hardcoding copy.
export const SITE = {
  name: "Tre' Galloway",
  role: 'Developer',
  email: 'tre@tregalloway.com',
  tagline: 'I design and build interfaces that hold up under real use.',
  description:
    "Portfolio of Tre' Galloway — developer, with an emphasis on speed, clarity, and the details most people skip.",
  status: 'Open to new work, Q3 2026',
  social: [
    { label: 'GitHub', href: 'https://github.com/your-username' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-username' },
    { label: 'X', href: 'https://x.com/your-username' },
  ],
  locale: 'en',
} as const;

export const NAV_LINKS = [
  { label: 'Work', href: '/work' },
  { label: 'Uses', href: '/uses' },
  { label: 'Favorites', href: '/favorites' },
  { label: 'About', href: '/about' },
] as const;