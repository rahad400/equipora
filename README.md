# Equipora — Equipment Rental Platform

Equipora is an equipment rental marketplace that connects equipment owners
with customers. Owners list equipment for rent, customers browse, book, and
pay online, and admins review listings and manage the platform.

**Live site:** https://equipora-three.vercel.app

## Key Features

- **Home page** — banner, featured equipment (6 approved items), equipment
  categories, how it works, why choose us, about, customer reviews, and a
  contact section, with Framer Motion animations.
- **All Equipment** — 3-column grid with backend search (name/location) and
  filters for category, rental type, price range, and availability, plus
  price/date sorting.
- **Equipment details** (private) — full information, owner details, rental
  terms, Add to Favorites, and a Book Now booking modal.
- **Payments** — Stripe Checkout redirect after booking, payment success and
  cancel pages, and Pay Now for pending bookings.
- **Customer dashboard** — overview stats, My Rentals table, Favorites table,
  and profile (name, photo, phone, address).
- **Owner dashboard** — add/edit/delete equipment (daily/weekly/monthly
  rental types and rental terms), approval status badges, rentals table, and
  earnings analytics with a monthly chart.
- **Admin dashboard** — platform analytics with a monthly bookings chart, all
  users with role management, all equipment with approve/reject/delete, and
  all rentals.
- **Authentication** — email/password and Google sign-in with Better Auth,
  JWT-based role access (Customer / Owner / Admin), protected routes that
  survive reloads, and a light/dark theme toggle.

## Packages Used

- `next`, `react`, `react-dom` — Next.js App Router frontend
- `better-auth`, `@better-auth/mongo-adapter`, `mongodb` — authentication,
  JWT, and the MongoDB adapter
- `framer-motion` — banner, featured equipment, and categories animations
- `lucide-react`, `react-icons` — icons
- `next-themes` — dark/light theme
- `sonner` — toast notifications
- `@base-ui/react`, `shadcn`, `class-variance-authority`, `cn`,
  `tw-animate-css` — UI components and styling helpers
- `tailwindcss`, `@tailwindcss/postcss` — Tailwind CSS (dev)
- `typescript`, `eslint`, `eslint-config-next`, `prettier`,
  `prettier-plugin-tailwindcss`, `@types/node`, `@types/react`,
  `@types/react-dom` — tooling (dev)

Stripe payments run through the backend's Stripe Checkout session, so no
Stripe client package is needed here.

## Environment Variables

Create a `.env.local` file (never commit real secrets) with:

```bash
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=your_better_auth_secret
NEXT_PUBLIC_SERVER_URL=http://localhost:8000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/equipora
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
IMGBB_API_KEY=your_imgbb_api_key
```

`NEXT_PUBLIC_SERVER_URL` points to the Equipora Express API server.

## Run Locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Other scripts:

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## Admin Account

Admin accounts cannot self-register. Register normally, then promote the
user to the `admin` role in the database (or ask an existing admin to change
the role from the Admin → All Users page).
