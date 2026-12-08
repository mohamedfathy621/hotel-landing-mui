# MF Hotels – Landing Page

A single-page landing site for the **Hotel Management System**: what it does for staff and guests, its live
features, roles and how it is built. Made with **React + TypeScript + Material UI**, scaffolded with **Vite**.

## Run

```bash
npm install
npm run dev        # http://localhost:5173 (or the next free port)
npm run build      # production build in dist/
npm run preview    # serve the build
npm run lint       # oxlint
```

Set `VITE_APP_URL` (see `.env.example`) to point the "Open the portal" buttons at the hotel front end.

## Sections

Header (sticky, solid on scroll, drawer on mobile) · Hero with a dashboard preview and key numbers · Management
portal features · Guest portal journey · Real-time features · Roles · How it's built (+ tech stack) · Call to
action · Footer.

## Editing

- **Copy**: all text lives in `src/content.ts`.
- **Colors & fonts**: `src/theme.ts` (deep indigo `#1E104E`, champagne gold `#C5A46D`, ivory `#FAF7F2`;
  Playfair Display headings, Poppins body).
- **Sections**: one component each in `src/components/`, assembled in `src/App.tsx`.
- **Logos**: `public/horizontalWhite.png` (dark backgrounds) and `public/horizontalNoBG.png`.
