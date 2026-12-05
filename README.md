# Harsh Rajesh Shahu — Developer Portfolio

React + Vite + Tailwind CSS v4 + Three.js + GSAP ScrollTrigger + Lenis.

## Start the project

```bash
npm install
npm run dev
```

Open the Local URL printed by Vite. To test on a phone, connect your phone and computer to the same Wi-Fi network and open the Network URL printed by Vite. Both dev and preview bind to `0.0.0.0`; use trusted networks only.

```bash
npm run build
npm run preview
```

## Where to make changes

| File | Purpose |
| --- | --- |
| `src/App.jsx` | Page composition and section order |
| `src/components/Header.jsx` | Navigation and mobile menu |
| `src/components/Hero.jsx` | Hero content |
| `src/components/Scene.jsx` | Three.js scene |
| `src/components/Intro.jsx` | Intro statement |
| `src/components/Work.jsx` | Projects section and project list |
| `src/components/ProjectCard.jsx` | Reusable project card |
| `src/components/Skills.jsx` | Technical skills section |
| `src/components/About.jsx` | Biography and facts |
| `src/components/Experience.jsx` | Employment experience |
| `src/components/Contact.jsx` | Contact and social links |
| `src/components/Footer.jsx` | Footer |
| `src/data/profile.js` | Name, email, phone and social URLs |
| `src/data/projects.js` | Projects, descriptions, image URLs and links |
| `src/data/skillGroups.js` | Skill categories and technologies |
| `src/hooks/usePortfolioAnimations.js` | GSAP, ScrollTrigger and Lenis setup and cleanup |
| `src/styles.css` | Original layout, colors and responsive styling |
| `src/typography.css` | Larger fonts, stronger weights and contrast overrides |

Keep the existing CSS class names and IDs when editing components; GSAP selectors and navigation use them. Typography overrides are imported after the base stylesheet in `main.jsx`.

## Before publishing

- Remote Unsplash visuals are placeholders; replace them with your own approved project imagery. Put local images in `public/images/` and use `/images/filename.webp` in project data.
- Dream Asia and Bsmart still have `#contact` placeholder links. Replace with approved public URLs if permitted by your employer/client.
- Clearly identify professional contributions to company/client projects and obtain permission for screenshots, logos and other protected material before publication. This structural refactor does not implement a new project ownership layout or assume permission has been granted.
- Verify experience, personal information and project descriptions before publishing.
- The CSS includes a reduced-motion preference rule; the original JS animations remain unchanged.

The project is supplied without `node_modules` or generated `dist`; run `npm install` locally. The source ZIP did not contain a lockfile.
