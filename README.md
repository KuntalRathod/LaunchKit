<img src="public/launchkit-logo.svg" alt="LaunchKit" width="64" height="64" />

# LaunchKit

**A Next.js SaaS starter with auth, billing and an AI chat already connected.**
Clone it, edit one config file, deploy.

[Live demo](https://launchkit-topaz.vercel.app) · [Repository](https://github.com/KuntalRathod/LaunchKit) · [Deployment guide](DEPLOYMENT.md) · [Changelog](CHANGELOG.md)

---

## What this is

Most of the first week of a SaaS goes to the same work: sign-in, a database, a pricing page, a billing webhook, a place to put an AI feature. LaunchKit is that work, done once and wired together, so you start on your own product.

It is a template, not a hosted service. You own the code, and nothing phones home.

## What you get

| Area | Built with | State |
| --- | --- | --- |
| Sign-in | Better Auth | GitHub, Google and Discord OAuth, sessions, protected routes |
| Database | Prisma + PostgreSQL | Schema, migrations and a typed client. Works with Neon |
| API | tRPC | End-to-end types, no hand-written REST layer |
| Billing | Polar | Checkout, customer portal and a webhook handler. Optional |
| AI | Vercel AI SDK + Gemini | Streaming chat, tool calling, `gemini-2.5-flash-lite` by default |
| Security | Arcjet | Shield, bot detection and rate limits on auth, API and AI routes. Optional |
| UI | Tailwind CSS 4 + shadcn/ui | Six colour themes, four corner radii, light and dark |
| Dashboard | Next.js App Router | Sidebar, settings, AI chat and a per-user onboarding checklist |
| Landing page | Next.js | Hero, features, pricing, comparison, FAQ and footer, all driven by config |

Payments and Arcjet switch themselves off when their keys are missing, so the app runs without them.

## Quick start

You need Node 22.12 or newer (Prisma 7 does not support Node 23) and a PostgreSQL database.

```bash
git clone https://github.com/KuntalRathod/launchkit.git
cd launchkit
npm install

cp .env.example .env      # then fill in the values below
npx prisma migrate dev    # creates the tables
npm run dev               # http://localhost:3000
```

Only three values are needed to see the landing page: `DATABASE_URL`, `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL`. Signing in needs a database that is actually reachable and at least one OAuth provider.

## Environment

| Variable | Needed for | Notes |
| --- | --- | --- |
| `DATABASE_URL` | Everything | Any PostgreSQL. A free [Neon](https://neon.tech) project works |
| `BETTER_AUTH_SECRET` | Sign-in | At least 32 characters. `openssl rand -base64 32` |
| `BETTER_AUTH_URL` | Sign-in | Your app URL, for example `http://localhost:3000` |
| `NEXT_PUBLIC_BASE_URL` | Sign-in | Same URL, exposed to the browser |
| `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` | OAuth | Callback: `/api/auth/callback/github` |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | OAuth | Callback: `/api/auth/callback/google` |
| `DISCORD_CLIENT_ID` / `DISCORD_CLIENT_SECRET` | OAuth | Callback: `/api/auth/callback/discord` |
| `GOOGLE_GENERATIVE_AI_API_KEY` | AI chat | From [Google AI Studio](https://aistudio.google.com) |
| `POLAR_ACCESS_TOKEN`, `POLAR_SUCCESS_URL`, `POLAR_WEBHOOK_SECRET` | Billing | All three, or none |
| `ARCJET_KEY` | Security | Without it, Arcjet is skipped with a console warning |

The sign-in page only shows the providers you have keys for.

## Make it yours

Everything that changes between products lives in `config.ts`:

- `appConfig`: name, tagline, URLs, creator, colour theme, corner radius, Arcjet rules
- `plansConfig`: pricing plans, mapped to Polar product IDs
- `landingConfig`: hero, features, steps, FAQ, comparison table, footer
- `dashboardConfig`: sidebar links and the onboarding checklist
- `legalConfig`: the privacy and terms pages
- `authConfig`: sign-in copy and which providers to offer

Change the name, the plans and the copy there, and the landing page, metadata and legal pages follow.

### Add an AI tool

The chat route is `app/api/ai/chat/route.ts`. Add a tool next to the existing ones:

```ts
tools: {
  getProjectStats: tool({
    description: "Get stats for the current user's projects",
    inputSchema: z.object({}),
    execute: async () => ({ totalProjects: 12, activeUsers: 48 }),
  }),
}
```

The model decides when to call it. Return plain JSON.

### Set up billing

1. Create a product in [Polar](https://polar.sh).
2. Put its ID in `plansConfig[n].productId` in `config.ts`.
3. Set the three `POLAR_*` variables.
4. Point the Polar webhook at `https://<your-domain>/api/auth/polar/webhooks`.

## Project map

```text
app/
  (marketing)/    landing page, privacy, terms
  (dashboard)/    dashboard, settings, AI chat (signed-in only)
  sign-in/        sign-in page
  api/            auth, tRPC and AI chat routes
features/         landing, auth, dashboard, ai and onboarding modules
components/       shared UI, the logo, shadcn/ui primitives
lib/              auth, database, AI model, billing, Arcjet helpers
trpc/             routers and client setup
prisma/           schema and migrations
public/           logo and hero artwork
config.ts         the one file you edit to rebrand
proxy.ts          redirects signed-out users away from protected routes
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Generate the Prisma client and build for production |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |

## Deploy

Vercel plus Neon is the shortest path. Create the database, set the environment variables above, import the repo, run `npx prisma migrate deploy` once against the production database, and set the OAuth callback URLs to your live domain.

[DEPLOYMENT.md](DEPLOYMENT.md) walks through it step by step.

## License

MIT. See [LICENSE](LICENSE).

---

Made by [Kuntal](https://github.com/KuntalRathod).
