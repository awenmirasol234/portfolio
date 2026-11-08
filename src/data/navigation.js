export const navItems = [
  { href: '#projects', label: 'Projects', id: 'projects' },
  { href: '#about', label: 'About', id: 'about' },
  { href: '#experience', label: 'Experience', id: 'experience' },
  { href: '#skills', label: 'Skills', id: 'skills' },
  { href: '#certifications', label: 'Certifications', id: 'certifications' },
  { href: '#education', label: 'Education', id: 'education' },
  { href: '#contact', label: 'Contact', id: 'contact' },
];

/**
 * Derived single-source-of-truth section IDs matching navigation item hrefs.
 */
export const sectionIds = navItems.map((item) => item.id);
