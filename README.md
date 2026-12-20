# harris.ali

My personal portfolio. React + Vite, plain CSS, no UI libraries.

Live: https://harris-ali1.github.io/harris.ali/

## Running it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/
```

## Layout

- `src/components/` has one component per page section (Hero, About, Work, etc.)
- `src/components/Work.jsx` holds the project list, so adding a project means adding an entry to `PROJECTS`
- `src/styles.css` holds all styles
- `public/assets/` has images, the résumé, and project reports

The contact form posts to Formspree.
