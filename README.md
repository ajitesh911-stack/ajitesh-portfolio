# Ajitesh Kumar — freelance portfolio

Portfolio site with an interactive 3D hero and four live concept demos (3D product configurator, analytics dashboard, booking MVP, 3D property showcase). 3D models are built procedurally with Three.js / React Three Fiber, so there are no external model files or licences to manage, and each scene only loads when scrolled into view.

## Edit your details

Update `src/lib/site.ts`:

- `email` — where project briefs are sent.
- `whatsapp` — digits only with country code, for example `919876543210`. The WhatsApp button appears automatically when this is set.
- `projects` — the portfolio entries shown in the Work section (demos live in `src/components/demos`).
- Capabilities, about reasons, strengths, packages, process, checklist and FAQ content.

The contact form has no backend. It opens the visitor's email app with a prefilled brief and offers a copy fallback.

## Run locally

```bash
npm install
npm run dev
```

## Check

```bash
npm run typecheck
npm run lint
npm run build
```

## Contact form email (Resend, free)

The "Email my brief" button posts to `src/app/api/contact/route.ts`, which emails the brief to you through [Resend](https://resend.com) (free: 3,000 emails/month). The client's address is set as Reply-To, so you can reply directly.

1. Sign up at resend.com **with ajiteshk.1997@gmail.com** (without a verified domain, Resend only delivers to your own account email).
2. Create an API key at https://resend.com/api-keys.
3. Copy `.env.example` to `.env.local` and paste the key into `RESEND_API_KEY`. Restart the server.

## Deploy free on Vercel

Push this folder to GitHub, import the repository in Vercel and deploy with the default Next.js settings. In Vercel > Settings > Environment Variables, add `RESEND_API_KEY` (and optionally `CONTACT_TO_EMAIL`), then redeploy.
