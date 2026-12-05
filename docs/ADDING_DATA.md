# Guide: Adding Data to Your Portfolio in the Future

This guide provides the complete, authoritative blueprint for maintaining and expanding your portfolio data. All portfolio content is centralized in **`src/data/`** and decoupled from UI components.

---

## 1. Portfolio Data Architecture Overview

```
src/
├── data/
│   ├── bio.js             # Personal details, hero tagline, contact socials, resume URL
│   ├── businessBenefits.js # Business outcome and service benefit copy
│   ├── projects.js        # Featured & standard projects for ScrollStack & modals
│   ├── experience.js      # Career timeline & work history
│   ├── skills.js          # Categorized skills & icon paths
│   ├── certifications.js  # Credentials, previews, and full-resolution certificates
│   ├── education.js       # Degrees, institutions, and dates
│   ├── faqs.js            # Frequently asked questions in the FAQ accordion
│   └── navigation.js      # Pill header anchor links and labels
public/
├── icons/                 # SVG technology icons (skills, stack items)
├── images/
│   ├── avatar/            # Profile photo (avatar.webp)
│   ├── certificates/      # High-res cert images & previews/
│   ├── engagements/       # Client discovery meeting photos
│   └── projects/          # Project thumbnail WebP images
├── logos/                 # Institutional/university logos
└── resume.pdf             # Direct resume download asset
```

> [!NOTE]
> All files placed in `public/` are served from the root URL. For example, `public/images/projects/demo.webp` is referenced in data files as `'/images/projects/demo.webp'` (never include `public` in the path).

---

## 2. Adding a Project

File: [`src/data/projects.js`](../src/data/projects.js)  
Asset Path: `public/images/projects/<slug>-thumbnail.webp`

### Data Schema
```javascript
{
  id: 7, // Unique numeric ID (increment from previous highest)
  slug: 'my-new-app', // URL-friendly lowercase string
  status: 'completed', // 'completed' | 'in-development' | 'archived'
  featured: true, // true displays the "Featured" badge on the ScrollStack card
  capstone: true, // optional capstone badge
  title: 'My New App',
  description: '1-2 concise sentences highlighting the problem solved and core capabilities.',
  highlights: [
    'Key impact or technical feature 1',
    'Offline-first or cloud architecture achievement',
    'Measurable result, user metric, or delivery milestone',
  ],
  role: 'Full-Stack Developer',
  type: 'mobile', // 'mobile' | 'web' | 'iot' | 'ml' | 'devops'
  technologies: ['Flutter', 'Dart', 'Firebase', 'SQLite'], // Names matching skills if possible
  thumbnail: '/images/projects/my-new-app-thumbnail.webp',
  images: [ // optional images for the project modal carousel
    '/images/projects/my-new-app-thumbnail.webp', // Multi-image carousel in project modal
  ],
  serviceHighlights: [ // optional summary items shown on the project card
    { icon: 'layers', title: 'Custom Build', description: 'Clean & reliable' },
  ],
  links: {
    github: 'https://github.com/awenmirasol234/my-new-app', // or null if private
    demo: 'https://my-new-app.vercel.app',                  // or null if not live
  },
  year: 2026,
}
```

### Steps:
1. Prepare a project screenshot or mock thumbnail. Convert to **`.webp`** format (recommended dimensions: `1200x675` or `800x450`, ~50–120 KB).
2. Save the file to `public/images/projects/<slug>-thumbnail.webp`.
3. Open `src/data/projects.js` and prepend or append the project object.
4. All projects render in the interactive **ScrollStack** and open a detailed **ProjectModal** when clicked; setting `featured: true` adds the `"Featured"` badge to the card.

---

## 3. Adding Work Experience

File: [`src/data/experience.js`](../src/data/experience.js)

### Data Schema
```javascript
{
  id: 5, // Increment numeric ID
  company: 'Company or Organization Name',
  role: 'Senior Software Engineer',
  type: 'full-time', // 'full-time' | 'part-time' | 'self-employed' | 'project-based' | 'volunteer'
  location: 'Cebu, Philippines',
  locationType: 'remote', // 'remote' | 'hybrid' | 'onsite'
  startDate: '2026-03', // Format: 'YYYY-MM'
  endDate: null,        // 'YYYY-MM' or null if currently working here
  current: true,        // true if active; false if completed
  responsibilities: [
    'Spearheaded design and deployment of offline-first POS engine',
    'Coordinated with stakeholders across multi-store rollout',
    'Automated CI/CD workflows and automated backup pipelines',
  ],
  technologies: ['Flutter', 'Dart', 'Docker', 'PostgreSQL'],
}
```

### Steps:
1. Add the new entry at the top of the array in `src/data/experience.js` (chronological order, latest first).
2. If this is your current role, set `current: true` and `endDate: null`. Update previous roles to `current: false` and set their `endDate`.

---

## 4. Adding Certifications & Awards

File: [`src/data/certifications.js`](../src/data/certifications.js)  
High-Res Asset: `public/images/certificates/<cert-name>.webp`  
Preview Asset: `public/images/certificates/previews/<cert-name>.webp`

### Data Schema
```javascript
{
  id: 8,
  title: 'AWS Certified Solutions Architect – Associate',
  issuer: 'Amazon Web Services',
  issuedYear: 2026,
  thumbnail: '/images/certificates/previews/aws-solutions-architect.webp',
  fullImage: '/images/certificates/aws-solutions-architect.webp',
}
```

### Steps:
1. Save the full-resolution certificate image (e.g. `1600x1200` WebP) into `public/images/certificates/`.
2. Run `npm run certs:sync` to generate the 0.5x preview in `public/images/certificates/previews/`.
3. Add the object to `src/data/certifications.js`.
4. The certificate deck automatically renders the preview, and clicking it triggers the lightbox modal with the high-resolution image.

---

## 5. Adding Skills & Tech Stack

File: [`src/data/skills.js`](../src/data/skills.js)  
Icon Path: `public/icons/<tech-name>.svg`

### Data Schema
```javascript
{
  category: 'Languages', // Or 'Frameworks', 'Data & APIs', 'DevOps', 'AI & Models', or 'Tools'
  items: [
    { name: 'Go', icon: '/icons/go.svg' },
    // existing items...
  ],
}
```

### Steps:
1. Download a clean monochrome/brand SVG icon (from [Simple Icons](https://simpleicons.org) or official docs).
2. Place it into `public/icons/<tech-name>.svg`.
3. Add the `{ name, icon }` object to the matching category array in `src/data/skills.js`.
4. **New Category**: `SkillsSection` dynamically derives the category label and distributes all skills across three infinite marquee tracks from `src/data/skills.js` (currently `Languages`, `Frameworks`, `Data & APIs`, `DevOps`, `AI & Models`, and `Tools`). Adding a new category object in `src/data/skills.js` requires no JSX changes.

---

## 6. Adding Education

File: [`src/data/education.js`](../src/data/education.js)  
Logo Path: `public/logos/<institution-logo>.svg`

### Data Schema
```javascript
{
  id: 2,
  institution: 'Institution Name',
  degree: 'Master of Science',
  field: 'Computer Science',
  major: 'Major in Distributed Systems', // optional
  status: 'ongoing', // 'completed' | 'ongoing'
  startYear: 2026,
  endYear: null,     // null or year (e.g. 2028)
  location: 'City, Country',
  logo: '/logos/institution-logo.svg',
  description: 'Specialization in distributed computing and fault-tolerant architecture.',
}
```

---

## 7. Adding or Updating FAQs

File: [`src/data/faqs.js`](../src/data/faqs.js)

### Data Schema
```javascript
{
  id: 'rates-and-timeline', // Unique kebab-case slug for accordion keys
  question: 'What is your typical project timeline and availability?',
  answer: 'For full-stack and mobile applications, typical MVPs range from 4 to 8 weeks depending on offline syncing, hardware integrations, and API scope.',
}
```

---

## 8. Updating Personal Bio, Resume, and Socials

File: [`src/data/bio.js`](../src/data/bio.js)  
Files: `public/resume.pdf` & `public/images/avatar/avatar.webp`

- **Update Resume**: Simply replace `public/resume.pdf` with your new exported PDF (keeping the same filename ensures all links work automatically).
- **Update Profile Photo**: Replace `public/images/avatar/avatar.webp` (recommended: 1:1 square WebP, `400x400` or `600x600`).
- **Update Social Links or Bio Text**: Edit fields in `src/data/bio.js`:
  ```javascript
  export const bio = {
    name: 'Al Duane Mirasol',
    role: 'Systems & Full-Stack Developer',
    handle: 'awenmirasol234',
    status: 'Available for projects',
    email: 'alduanecuevasmirasol@gmail.com',
    bio: 'Your updated bio tagline here...',
    aboutQuote: 'Your philosophy quote here...',
    avatar: '/images/avatar/avatar.webp',
    resumeUrl: '/resume.pdf',
    location: 'Cebu, Philippines',
    hero: { /* eyebrow, headlinePrefix, headlineItalic, headlineSuffix, ctaPrimary, ctaSecondary */ },
    social: {
      github: 'https://github.com/awenmirasol234',
      linkedin: 'https://www.linkedin.com/in/al-duane-mirasol-868a7731b',
      x: 'https://x.com/AlDuane86906',
    },
    cta: { /* eyebrow, headline, description, buttonLabel, bookingUrl, emailSubject */ },
    collaboration: { /* eyebrow, headline, photos, pillars */ },
  };
  ```

---

## 9. Adding a Completely New Section to the Page

If you ever want to add a brand-new section (e.g., `#testimonials` or `#blog`):

1. **Create the section component**: `src/components/sections/TestimonialsSection.jsx`
   - Make sure its top-level `<section>` uses `id={SECTION_IDS.TESTIMONIALS}` and `className="space-y-8 scroll-mt-28 md:scroll-mt-32"` (vertical spacing between sections is managed centrally by `<main>` in `src/App.jsx`).
2. **Add to Navigation**: Open `src/data/navigation.js`, add `TESTIMONIALS: 'testimonials'` to `SECTION_IDS`, and add the item to `navItems`:
   ```javascript
   { href: `#${SECTION_IDS.TESTIMONIALS}`, label: 'Testimonials', id: SECTION_IDS.TESTIMONIALS }
   ```
3. **Mount in Page**: In `src/App.jsx`, import and insert `<TestimonialsSection />` at your desired position.
4. **Scroll & Active Tracking**: Because `useActiveSection.js` dynamically pulls all links from `navigation.js`, the pill navbar will **automatically** track scroll position and smooth-scroll to your new section with zero extra configuration!

---

## 10. Checklist & Verification Rules

Before committing new data:
- [ ] **Image optimization**: Convert PNGs/JPEGs to `.webp` using Squoosh, Sharp, or Photoshop.
- [ ] **Relative paths**: Check that paths start with `/` (e.g., `/images/...`) without the word `public`.
- [ ] **Unique IDs**: Verify `id` numbers or slugs are unique within that data file.
- [ ] **Run Build Verification**: Run `npm run build` to verify there are no syntax errors, broken imports, or bundle failures.
