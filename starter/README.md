# Starter App

A minimal slug generator demonstrating the starter. Replace this description with your product.

<p align="center">
  <img src="docs/screenshot-desktop.png" alt="Example slug generator on a desktop-width screen" width="480">
  <img src="docs/screenshot-phone.png" alt="Example slug generator on a phone-width screen" width="250">
</p>

## Install and verify

Needs Node 26 (`node -v`) and npm 11.

```bash
npm ci
npx playwright install chromium
npm run verify
```

The first two need network. The browser is downloaded once per Playwright version and shared between projects. On Linux use `npx playwright install --with-deps chromium`.

`verify` stops at the first failure: type check, unit tests, production build, browser smoke test of the built output (desktop and phone). The smoke test uses port 4173 and fails if it is busy; set `E2E_PORT` to use another.

Development server:

```bash
npm run dev
```

## Make it yours

1. Name: `npm pkg set name=my-product && npm install --package-lock-only`, then set `APP_NAME` in `src/config.ts`.
2. Fill in `BRIEF.md` and the date in `STARTER.md`.
3. Replace `src/domain/slug.ts`, its tests, the text and form in `index.html`, `src/ui/main.ts`, and the journey in `e2e/smoke.spec.ts`.
4. Colours, font, spacing and radius are CSS variables in `src/ui/tokens.css`.
5. `git init` and commit, including `package-lock.json`. Create an independent repository, check its visibility, and push only source and tests. Keep credentials and generated output out of Git.

Before release, work through `RELEASE-CHECKLIST.md`.

## Hosting

Nothing is deployed for you. If the project should stay private, check your host's access settings first: on Vercel Hobby, Standard Protection leaves production domains public. Test anonymous requests to every domain, deployment URL, asset and API path before sharing anything, and keep access tokens out of the repository.
