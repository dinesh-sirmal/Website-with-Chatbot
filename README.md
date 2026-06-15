# Waypoint — demo holiday planning site

A small multi-page Next.js site for practicing **hosting and deployment**
before wiring up the Ollama + RAG chatbot you built earlier. Everything
here is placeholder content (destinations, copy, the contact form) — the
trip planner on `/plan` is the one piece that's fully interactive.

## What's included

```
waypoint/
├── app/
│   ├── page.jsx            → Home (hero, how it works, featured trips)
│   ├── destinations/        → Browse + filter destinations
│   ├── plan/                → Interactive day-by-day trip planner
│   ├── about/                → About page
│   ├── contact/             → Demo contact form
│   ├── layout.jsx            → Shared layout (navbar + footer + fonts)
│   └── globals.css           → Tailwind + global styles
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── DestinationCard.jsx
│   └── PostcardArt.jsx       → Flat SVG illustrations (no external images)
├── data/destinations.js      → Placeholder destination data
├── .env.local.example         → Where the chatbot API URL will go later
└── package.json
```

## 1. Run it locally

You'll need [Node.js](https://nodejs.org) 18 or newer.

```bash
# unzip the project, then from inside the waypoint/ folder:
npm install
npm run dev
```

Open `http://localhost:3000` — you should see the home page. Try `/plan`
to use the itinerary builder.

If anything looks unstyled, stop the dev server and run `npm install`
again, then `npm run dev`.

## 2. Host it (recommended: Vercel)

Vercel is built by the same team as Next.js and is the easiest path —
no server configuration needed.

**Step 1 — Push the project to GitHub**
```bash
cd waypoint
git init
git add .
git commit -m "Initial commit"
```
Create a new empty repo on GitHub, then:
```bash
git remote add origin https://github.com/YOUR_USERNAME/waypoint.git
git branch -M main
git push -u origin main
```

**Step 2 — Import into Vercel**
1. Go to [vercel.com](https://vercel.com) and sign up/log in with GitHub.
2. Click **Add New → Project**.
3. Select the `waypoint` repo you just pushed.
4. Leave the default settings — Vercel auto-detects Next.js (build command
   `next build`, output handled automatically).
5. Click **Deploy**.

After a minute or two you'll get a live URL like
`https://waypoint-yourname.vercel.app`. Every time you `git push` to
`main`, Vercel redeploys automatically.

**Step 3 — Custom domain (optional)**
In the Vercel project, go to **Settings → Domains** and add your own
domain. Vercel gives you the DNS records to add at your domain registrar.

### Alternative: Netlify
Same flow — push to GitHub, then on [netlify.com](https://netlify.com)
choose **Add new site → Import an existing project**, pick the repo, and
use build command `npm run build` with publish directory left as the
Next.js default (Netlify's Next.js plugin handles this automatically).

## 3. Where the chatbot plugs in later

When you're ready to add the Ollama + RAG chatbot from the earlier guide:

1. Create `hooks/useChat.js` and `components/ChatWidget.jsx` as described
   in that guide.
2. Drop `<ChatWidget />` into `app/layout.jsx` (inside `<body>`, alongside
   `<Navbar />` and `<Footer />`) so it appears as a floating widget on
   every page — home, destinations, plan, about, and contact.
3. Copy `.env.local.example` to `.env.local` and set
   `NEXT_PUBLIC_API_URL` to your FastAPI backend's address.
4. For production, redeploy your FastAPI backend (with CORS pointed at
   your Vercel domain) and update `NEXT_PUBLIC_API_URL` as an environment
   variable in your Vercel project settings (**Settings → Environment
   Variables**), then redeploy.

## Notes

- Built with Next.js 14 (App Router) + Tailwind CSS.
- All illustrations are inline SVG — no image hosting needed.
- The trip planner's data lives only in React state, so it resets on
  refresh. That's expected for this demo.
