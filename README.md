# Teera Resto Café

A static Next.js website for Teera Resto Café in Yelahanka, Bengaluru. The site includes a searchable menu, gallery, events and directions. Table enquiries open a WhatsApp draft.

## Local development

Use Node.js 22 or later and npm.

```sh
npm ci
npm run dev
```

Open [localhost:8000](http://localhost:8000).

## Production

Run `npm run build` to generate the static site in `out/`. For Vercel, import the repository with the project root as the application directory and use the Next.js preset. No environment variables are required.

## Content

- Menu items, prices and featured dishes are in `lib/menu.js`.
- The address and Google Maps links are in `lib/location.js`.
- Café photos and videos are in `public/media/`.
- Font and Three.js licenses are in `public/assets/`.
