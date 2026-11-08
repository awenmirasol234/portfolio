export const navItems = [
  { href: '#projects', label: 'Projects' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

/**
 * Derived single-source-of-truth section IDs matching navigation item hrefs.
 */
export const sectionIds = navItems.map((item) => item.href.slice(1));
