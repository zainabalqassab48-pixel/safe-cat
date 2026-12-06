# Safe Cat

A cat-care app for Qatif, Dammam and Khobar: find a cat sitter while you travel, host cats at home, and adopt or rehome cats.

Built with React Native, Expo (SDK 58), TypeScript and Supabase (free plan). Login and profiles use Supabase; cats and hosts are still sample data for now.

## Connect Supabase (one time)

1. In Supabase, open **SQL Editor → New query**, paste everything from `supabase/schema.sql`, and click **Run**. This creates the tables, the security rules and the photo storage.
2. Copy `.env.example` to a new file named `.env`, and paste your **publishable key** from Supabase (green **Connect** button, or Project Settings → API Keys). The project URL is already filled in.
3. For easy testing, turn off email confirmation: **Authentication → Sign In / Providers → Email → Confirm email** off. (Turn it back on before real users join.)
4. Restart the app with `npx expo start -c`.

## Run it on your phone (free)

1. Install [Node.js](https://nodejs.org) (the LTS version).
2. Unzip this folder, open a terminal in it, and run:
   ```bash
   npm install
   npx expo start
   ```
3. Install the **Expo Go** app on your phone and scan the QR code from the terminal.
   Your phone and computer must be on the same WiFi.

If Expo Go says this project's SDK version isn't supported, update Expo Go first.

## What's in it

| Screen | File |
| --- | --- |
| Welcome: sign up / log in | `src/app/index.tsx` |
| Home | `src/app/(tabs)/home.tsx` |
| Find a cat sitter (city filter) | `src/app/(tabs)/sitters.tsx` |
| Host profile + booking | `src/app/host/[id].tsx` |
| Adopt (All / Kittens / Adults filter) | `src/app/(tabs)/adopt.tsx` |
| Cat profile | `src/app/cat/[id].tsx` |
| List a cat for adoption (50 SR ad fee) | `src/app/list-cat.tsx` |
| Messages, Profile (placeholders) | `src/app/(tabs)/messages.tsx`, `profile.tsx` |

- **Sample data and rules:** `src/data.ts`. Cats, hosts, fees (5 SR per booking, 50 SR per adoption ad), and the kitten rule: under 1 year = kitten, 1 year and above = adult.
- **Supabase client and login:** `src/lib/supabase.ts`, `src/lib/auth.tsx`.
- **Database tables and security rules:** `supabase/schema.sql`.
- **Colors and fonts:** `src/theme.ts`.
- **Cat and home drawings, icons:** `src/components/Drawings.tsx`.

## Next steps (from the plan)

2. Save cat profiles and photos.
3. Real host listings and booking requests.
4. Adoption ads and requests.
5. Chat and daily stay photos.
