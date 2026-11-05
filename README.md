# Portfolio

A data-driven static portfolio site. Content lives in JavaScript modules; assets are served from `public/`.

## Status

No build step yet. There is no `package.json` or entry point: the site is content and assets only. Adding a framework or bundler later is a separate task.

## Layout

```
data/       Content as ES modules, re-exported through data/index.js
public/     Static assets, referenced from the site root (/icons/..., /images/...)
.agents/    Agent skills and tooling, not site code
```

## Editing content

Change the files in `data/`:

| File              | Content                          |
| ----------------- | -------------------------------- |
| `bio.js`          | Name, role, contact, social links |
| `projects.js`     | Project cards and thumbnails      |
| `experience.js`   | Work history                     |
| `skills.js`       | Skill categories and icons       |
| `certifications.js` | Certificates and thumbnails    |
| `education.js`    | Education                        |
| `faqs.js`         | FAQ entries                      |
| `navigation.js`   | Nav, footer nav, section ids     |

Asset paths are root-absolute: `/icons/python.svg`, `/images/avatar/avatar.webp`. Every path in `data/` must exist under `public/` with the same name.

## Conventions

- New content goes in `data/`, not in markup.
- Images are `.webp`; icons are `.svg`.
- Keep filenames lowercase and hyphenated.
