# Dhaka Elegance — Premium Homepage

A React + Vite + Tailwind CSS + Framer Motion homepage for **Dhaka Elegance**,
a premium interior design studio in Dhaka, Bangladesh.

This is the **homepage only**, built with mock data and an architecture that's
ready to plug into a future MERN backend (Node.js + Express + MongoDB) without
rebuilding the frontend.

## Design system

- Colors: parchment `#F5F3EF`, ink `#171715`, taupe `#8B8478`, brass `#B39A72`
- Display type: Cormorant Garamond · Body/UI type: Manrope
- Signature moment: the "From Vision to Reality" section — a sticky, scroll-driven
  six-stage journey where the image, copy, and progress rail update together as
  you scroll (`src/sections/Process.jsx`)

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

## Project structure

```
src/
  components/   Reusable UI: Navbar, Footer, Button, ProductCard, ProjectCard, ...
  sections/     Homepage sections: Hero, Services, FeaturedProjects, ...
  pages/        Home.jsx composes all sections
  data/         Mock content: products.js, projects.js, services.js,
                testimonials.js, blogs.js, process.js
  hooks/        (empty — ready for future data-fetching hooks)
  services/     (empty — ready for future API client, e.g. axios instance)
  utils/        (empty — ready for future formatters/helpers)
```

## Connecting the future MERN backend

Each `data/*.js` file exports a plain array shaped exactly like the future API
responses (`GET /api/products`, `GET /api/projects`, `GET /api/services`,
`GET /api/blogs`, `GET /api/testimonials`). To go live:

1. Add an API client in `src/services/` (e.g. an `axios` instance pointed at
   your Express API).
2. Add a `hooks/useProducts.js`-style hook (or TanStack Query) that fetches
   from the API and returns the same shape as the mock data.
3. Swap the `import { products } from "../data/products"` line in the relevant
   section for the new hook. No component markup needs to change, since
   components already consume plain arrays of objects with `id`/`slug` fields.

Not built in this phase (by design): backend, auth, admin dashboard, cart,
checkout, payments, database. The component and data structure are shaped so
these can be added later without reworking the homepage.

## Images

Placeholder imagery is pulled from Unsplash for development. Swap the `image`
URLs in `src/data/*.js` for Cloudinary-hosted assets once the backend is live.
