# SILVERFRAME® — Creative Studio Portfolio

A cinematic, dark editorial portfolio starter built with Next.js, React, TypeScript, GSAP, and CSS.

## Requirements
- Node.js 20.9+
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Customize your identity
1. Edit the studio name and copy in `src/components/Portfolio.tsx`.
2. Edit project titles, categories, descriptions, and image paths in `src/data/projects.ts`.
3. Replace the placeholder project images with your own files in `public/images/`.
4. Add your showreel as `public/media/showreel.mp4`.
5. Update the email and social links in `src/data/projects.ts` and `src/components/Portfolio.tsx`.
6. Change the silver/white palette in `src/app/globals.css` under `:root`.

## Deploy to Vercel
Push the project to a Git repository, import it in Vercel, and use the default Next.js build settings. No environment variables are required.

## Notes
- The project cards currently use CSS placeholder artwork; they are intentionally easy to replace.
- The showreel modal expects `public/media/showreel.mp4`.
- The contact email is a placeholder and must be changed before publishing.
- This is a front-end portfolio starter; it does not include a CMS or contact-form backend.
