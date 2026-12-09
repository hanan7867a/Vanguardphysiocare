# Classic (light) design backup

This folder holds the previous light design of the website, exactly as it was
before the premium dark redesign.

## How to bring the classic design back

Copy these four files back into the `app/` folder, replacing the current ones:

- `page.tsx`
- `globals.css`
- `layout.tsx`
- `mobile-nav.tsx`

Then restart the dev server (`npm run dev`).

The SEO files added with the dark design (`app/site.ts`, `app/robots.ts`,
`app/sitemap.ts`) work with both designs and can stay.
