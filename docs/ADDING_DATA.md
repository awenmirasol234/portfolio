# Adding Portfolio Data

Portfolio content is stored in `src/data/` and imported by presentation components. Do not hardcode projects, skills, experience, education, certificates, or personal links in JSX.

## Data Files

| File | Used for |
|---|---|
| `bio.js` | Profile, hero copy, contact details, social links, resume, collaboration content |
| `businessBenefits.js` | Business outcome cards |
| `certifications.js` | Certificate titles, issuers, years, previews, and full images |
| `education.js` | Education records |
| `experience.js` | Work history and responsibilities |
| `faqs.js` | FAQ questions and answers |
| `navigation.js` | Section IDs and navbar items |
| `projects.js` | Project cards, modal content, images, technologies, and links |
| `skills.js` | Categorized skills and icon paths |

All `public/` assets use root-relative URLs in data, for example:

```javascript
thumbnail: '/images/projects/example-thumbnail.webp'
icon: '/icons/example.svg'
logo: '/logos/example.svg'
```

Do not write `public/images/...` in a data file or component.

## Projects

File: `src/data/projects.js`
Thumbnail directory: `public/images/projects/`

```javascript
{
  id: 7,
  slug: 'my-new-app',
  status: 'completed',       // completed | in-development | archived
  featured: true,
  capstone: false,           // optional
  title: 'My New App',
  description: 'A short description of the problem and solution.',
  highlights: [
    'Important technical or business outcome',
  ],
  serviceHighlights: [       // optional card metrics
    { icon: 'layers', title: 'Custom Build', description: 'Clean and reliable' },
  ],
  role: 'Full-Stack Developer',
  type: 'mobile',            // mobile | web | iot | ml | devops
  technologies: ['Flutter', 'Dart'],
  thumbnail: '/images/projects/my-new-app-thumbnail.webp',
  images: [
    '/images/projects/my-new-app-thumbnail.webp',
  ],
  links: {
    github: null,
    demo: null,
  },
  year: 2026,
}
```

Use WebP images where possible. Recommended thumbnail sizes are `1200x675` or `800x450`.

Add the object to `projects` and verify that the project thumbnail and optional carousel images exist. Projects render in the ScrollStack and open in `ProjectModal`.

## Work Experience

File: `src/data/experience.js`

```javascript
{
  id: 5,
  company: 'Company or Organization',
  role: 'Full-Stack Developer',
  type: 'full-time',          // full-time | part-time | self-employed | project-based | volunteer
  location: 'Cebu, Philippines',
  locationType: 'remote',    // remote | hybrid | onsite
  startDate: '2026-03',       // YYYY-MM
  endDate: null,              // YYYY-MM or null
  current: false,
  responsibilities: [
    'Describe a delivered responsibility or result',
  ],
  technologies: ['React', 'Node.js'],
}
```

Keep entries in the existing chronological order. Set `endDate` and `current` consistently.

## Certifications

File: `src/data/certifications.js`
Full images: `public/images/certificates/`
Previews: `public/images/certificates/previews/`

```javascript
{
  id: 8,
  title: 'Certificate Name',
  issuer: 'Issuing Organization',
  issuedYear: 2026,
  thumbnail: '/images/certificates/previews/certificate-name.webp',
  fullImage: '/images/certificates/certificate-name.webp',
}
```

Steps:

1. Add the full certificate image to `public/images/certificates/`.
2. Run `npm run certs:sync`.
3. Add the generated preview and full-image paths to `certifications.js`.
4. Run `npm test` and `npm run build`.

The sync script generates 0.5x WebP previews and removes orphan previews according to `scripts/cert-preview-policy.js`.

## Skills

File: `src/data/skills.js`
Icons: `public/icons/`

```javascript
{
  category: 'Languages',
  items: [
    { name: 'GraphQL', icon: '/icons/graphql.svg' },
  ],
}
```

Existing categories are `Languages`, `Frameworks`, `Data & APIs`, `DevOps`, `AI & Models`, and `Tools`. The skills section reads categories dynamically, so a new category does not require a JSX change.

Use an SVG icon and confirm that the referenced file exists.

## Education

File: `src/data/education.js`
Logo directory: `public/logos/`

```javascript
{
  id: 2,
  institution: 'Institution Name',
  degree: 'Bachelor of Science',
  field: 'Information Technology',
  major: 'Major in Programming',
  status: 'ongoing',          // completed | ongoing
  startYear: 2022,
  endYear: null,
  location: 'City, Country',
  logo: '/logos/institution-logo.svg',
  description: 'Short description of the program.',
}
```

## FAQs and Business Benefits

FAQs are stored in `src/data/faqs.js`:

```javascript
{
  id: 'unique-kebab-case-id',
  question: 'Question shown in the accordion',
  answer: 'Answer shown when the item opens',
}
```

Business benefit cards are stored in `src/data/businessBenefits.js`:

```javascript
{
  title: 'Benefit title',
  description: 'Short explanation of the benefit.',
  icon: 'layers',
}
```

Use icon names supported by `src/components/ui/Icons.jsx`.

## Bio, Links, and Assets

File: `src/data/bio.js`

Update personal information, hero copy, social links, CTA copy, collaboration photos, and resume paths there. Replace the matching files in `public/` when updating the avatar, resume, or engagement photos.

The current booking URL is empty, so the CTA falls back to email. Set `bio.cta.bookingUrl` only when a real booking URL is available.

## Adding a Navigation Section

1. Add the section ID to `SECTION_IDS` in `src/data/navigation.js`.
2. Add its navbar item to `navItems`.
3. Create the section component under `src/components/sections/`.
4. Import and render it in `src/App.jsx`.
5. Give the section the matching `id` and the existing scroll-offset classes.
6. Confirm that the active-section hook finds the new navigation target.

`EducationFaqSection` currently renders the education and FAQ panels together. The contact navigation item targets the footer contact section.

## Verification Checklist

- [ ] Data is in `src/data/`, not embedded in JSX.
- [ ] Asset paths start with `/images/`, `/icons/`, `/logos/`, or `/resume.pdf`.
- [ ] New image elements include descriptive `alt` text and `decoding="async"`.
- [ ] Loading behavior matches the surrounding component and image purpose.
- [ ] IDs and slugs are unique.
- [ ] New icon names exist in `Icons.jsx` when used by a benefit or project highlight.
- [ ] Run `npm test`.
- [ ] Run `npm run build`.
