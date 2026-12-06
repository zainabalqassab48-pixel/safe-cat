<p align="center">
  <img src="assets/icon.png" alt="Safe Cat logo: a brown cat sleeping inside a little house" width="160">
</p>

<h1 align="center">Safe Cat</h1>

<p align="center">
  A cat-care app for Qatif, Dammam and Khobar: find a trusted cat sitter while you travel,<br>
  host cats in your home, and adopt or rehome cats.
</p>

<p align="center">
  React Native · Expo · TypeScript · Supabase
</p>

---

## Why I built it

As a cat owner, the first question before every trip is: *who will take care of my cat?* Safe Cat brings cat owners, trusted hosts and future adopters together in one app.

## Features

- **Find a cat sitter:** browse hosts by city (Qatif, Dammam, Khobar), see their home, rules, price per night and rating.
- **Host cats at home:** hosts list their home and earn from caring for cats (cats stay at the host's home; owners drop them off).
- **Adopt a cat:** browse cats with All / Kittens / Adults filters. Cats under 1 year old are automatically labeled as kittens.
- **Rehome a cat:** post an adoption ad (50 SR ad fee). Adopting is free.
- **Real accounts:** sign up and log in with email, with your name, city and roles saved to your profile.

<!-- Add screenshots: save them in assets/screenshots/ and remove the comment marks below.
## Screenshots

<p align="center">
  <img src="assets/screenshots/welcome.png" width="200">
  <img src="assets/screenshots/home.png" width="200">
  <img src="assets/screenshots/adopt.png" width="200">
  <img src="assets/screenshots/cat-profile.png" width="200">
</p>
-->

## Built with

| Part | Tools |
| --- | --- |
| App | React Native, Expo (SDK 58), Expo Router, TypeScript |
| Backend | Supabase (free plan): Auth, Postgres, Storage |
| Security | Row-level security: each user can only change their own data |
| Design | Custom pastel UI and logo, drawn with SVG |

Planned and designed by me, built with the help of AI (Claude) for the designs and code.

## Run it yourself

1. Install [Node.js](https://nodejs.org) (LTS) and the **Expo Go** app on your phone.
2. Clone and install:
   ```bash
   git clone https://github.com/zainabalqassab48-pixel/safe-cat.git
   cd safe-cat
   npm install
   ```
3. Set up Supabase (free):
   - Create a project, then open **SQL Editor → New query**, paste `supabase/schema.sql`, and click **Run**.
   - Copy `.env.example` to `.env` and add your project URL and **publishable** key (never the secret key).
4. Start the app and scan the QR code with Expo Go:
   ```bash
   npx expo start -c
   ```
   If your phone can't connect, try `npx expo start -c --tunnel`.

## Project structure

| What | Where |
| --- | --- |
| Screens | `src/app/` (Expo Router: each file is a screen) |
| Login and Supabase client | `src/lib/auth.tsx`, `src/lib/supabase.ts` |
| Database tables and security rules | `supabase/schema.sql` |
| Sample cats, hosts, fees and the kitten rule | `src/data.ts` |
| Drawings and icons | `src/components/Drawings.tsx` |
| Colors and fonts | `src/theme.ts` |

## Roadmap

- [x] App screens and design
- [x] Sign up, log in and profiles with Supabase
- [ ] Save real cat profiles and photos
- [ ] Real host listings and booking requests
- [ ] Adoption ads and requests
- [ ] Chat and daily photo updates during a stay

## License

MIT © Zainab Alqassab
