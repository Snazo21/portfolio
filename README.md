# Sinazo Mjomle — Portfolio (PWA)

A clean, black/grey/white portfolio built with **React**, **Vite**, and **vite-plugin-pwa**. It can be installed like an app on desktop or mobile.

## Sections

- Hero / Profile
- About
- Experience
- Education
- Skills
- App Demos
- Contact

The app demo links are placeholders in `src/data/portfolioData.js` so you can add the real URLs later.

## Run locally

```bash
npm run dev
```

## Build for production

```bash
npm run build
npm run preview
```

## Install as an app

After building, open the preview URL in Chrome/Edge. You should see an install icon in the address bar (or menu → Install Sinazo Portfolio). On mobile, use "Add to Home Screen".

## Add demo links

Open `src/data/portfolioData.js` and update the `link` field for each item in the `demos` array.
