# ONE Agencies — Creative Digital Studio

Premium creative agency website for **ONE Agencies**. Built from the original hand-drawn
concept sketches: animated orange paint intro, expressive hero typography, interactive
portfolio, cinematic "Who we are" reveal, immersive team profiles and a bold contact
experience.

## Stack

- React 18 + Vite
- Tailwind CSS
- GSAP + ScrollTrigger
- Lenis smooth scrolling
- SVG / CSS custom paint effects

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Editing content

All editable content lives in `src/data/site.js`:

- `projects` — portfolio entries (name, category, image, description, optional `url`)
- `team` — team members (name, role, bio, image, optional `email` / `socials`)
- `contact.email` — agency email used for every `mailto:` link
- `contact.socials` — social profiles (leave `url: null` to hide a link)

## Accessibility

- Respects `prefers-reduced-motion` (animations and smooth scrolling are disabled).
- Keyboard accessible navigation, modals and team profiles.
