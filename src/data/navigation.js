export const SECTION_IDS = Object.freeze({
  PROJECTS: 'projects',
  ABOUT: 'about',
  EXPERIENCE: 'experience',
  SKILLS: 'skills',
  CERTIFICATIONS: 'certifications',
  EDUCATION: 'education',
  CONTACT: 'contact',
});

export const navItems = [
  { href: `#${SECTION_IDS.PROJECTS}`, label: 'Projects', id: SECTION_IDS.PROJECTS },
  { href: `#${SECTION_IDS.ABOUT}`, label: 'About', id: SECTION_IDS.ABOUT },
  { href: `#${SECTION_IDS.EXPERIENCE}`, label: 'Experience', id: SECTION_IDS.EXPERIENCE },
  { href: `#${SECTION_IDS.SKILLS}`, label: 'Skills', id: SECTION_IDS.SKILLS },
  { href: `#${SECTION_IDS.CERTIFICATIONS}`, label: 'Certifications', id: SECTION_IDS.CERTIFICATIONS },
  { href: `#${SECTION_IDS.EDUCATION}`, label: 'Education', id: SECTION_IDS.EDUCATION },
  { href: `#${SECTION_IDS.CONTACT}`, label: 'Contact', id: SECTION_IDS.CONTACT },
];

/**
 * Derived single-source-of-truth section IDs matching navigation item hrefs.
 */
export const sectionIds = navItems.map((item) => item.id);
