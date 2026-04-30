# Roca Group — Static HTML/CSS/JS Site

A static export of the Roca Group construction portfolio site. No build step,
no framework, no backend — just plain HTML, CSS and JavaScript.

## Pages

| File | Description |
|---|---|
| `index.html` | Home |
| `our-approach.html` | Our Approach |
| `our-sectors.html` | Our Sectors |
| `projects-current.html` | Current Projects |
| `projects-completed.html` | Completed Projects |
| `project-detail.html?slug=...` | Project Detail (driven by `slug` query param) |
| `contact.html` | Contact (form opens user's email client) |
| `admin-auth.html` | Admin sign-in (demo only) |
| `admin-projects.html` | Admin dashboard (demo only, lists hardcoded projects) |

## Folders

- `css/styles.css` — full design system (Bold & Architectural)
- `js/main.js` — header scroll state, mobile nav, toast helper
- `assets/` — logo and image library

## Editing content

Projects are hardcoded into the HTML files. To add or edit a project:

1. Add/update its entry in **all three** of the following:
   - `projects-current.html` or `projects-completed.html` (depending on status)
   - `index.html` (if you want it featured on the homepage)
   - `project-detail.html` (extend the `PROJECTS` array inside the inline `<script>` block — this drives the detail page)
   - `admin-projects.html` (extend the `PROJECTS` array)
2. Drop the hero image into `assets/`.

Tip: the `PROJECTS` array in `project-detail.html` is the single source of
truth that the detail page reads via `?slug=`. Keep slugs in `<a href="project-detail.html?slug=...">`
links consistent with that array.

## Hosting

Upload the entire folder to any static host:

- Netlify (drag & drop)
- GitHub Pages
- Vercel
- Cloudflare Pages
- Traditional shared hosting (Apache/nginx)

No server-side runtime is required.

## Contact form

The static contact form opens the visitor's default email client with a
prefilled message to `hello@rocagroup.com`. To wire it up to a backend
(Formspree, Netlify Forms, etc.), edit the form action in `contact.html`.

## Admin notes

`admin-auth.html` and `admin-projects.html` are static demos. Sign-in just
flips a sessionStorage flag; the table is read-only. For real CRUD, use
the original Lovable Cloud build of the project.
