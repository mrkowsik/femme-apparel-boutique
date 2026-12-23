# Femme Apparel Boutique — Grace Bay Storefront

Custom multi-page React storefront built for **Femme Apparel Boutique** (`@femmeappareltci`), Salt Mills Plaza Unit #32, Grace Bay, Providenciales, Turks and Caicos Islands.

## Stack

- React 19 + Vite 6
- `react-router-dom` multi-page storefront routes (`/`, `/shop`, `/collections/:slug`, `/product/:id`, `/sale`, `/cart`, `/about`, `/size-guide`, `/faq`, `/contact`, and policy pages)
- `motion` (`motion/react`) section reveal choreography
- `lenis` smooth inertial scrolling
- `lucide-react` UI iconography

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:5173/`.

## Production Build

```bash
npm run build
npm run preview
```

SPA fallback rewrites are included in [`vercel.json`](./vercel.json) and [`public/_redirects`](./public/_redirects) for static hosts.
