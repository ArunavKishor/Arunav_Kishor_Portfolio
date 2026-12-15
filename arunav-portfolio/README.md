# Arunav Kishor — Personal Portfolio

An original, responsive single-page portfolio built with React, Vite, and Tailwind CSS. The previous uploaded portfolio was used only as a structural reference; this UI and its content are newly authored.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Add your personal assets
1. Add your professional photo as `public/assets/arunav-profile.jpg` (JPG works best). The hero currently displays an initials-based placeholder until the image is present.
2. Add your latest resume PDF as `public/assets/Arunav_Kishor_Resume.pdf`, then set `resumeAvailable = true` in `src/App.jsx`. The download button will then point to the PDF.
3. Replace the placeholder project links only after confirming public repository or live-demo URLs. No project links have been invented.

## Before publishing
- Confirm that the phone number and email are suitable for public display.
- Verify the exact start date of your teaching role if you want a date range shown.
- Add verified links/screenshots for MindRise and R-SAT if available.
- Review all copy and test the site on a mobile device.

## Deploy
You can deploy the project to Vercel, Netlify, or another static hosting service. Use `npm run build` and publish the generated `dist` directory.
