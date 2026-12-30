# BiT Kit

A small, tested web starter you copy: Vite, TypeScript and Playwright. Each copy is independent, with no hosted service, shared parent folder, private registry or special credentials.

Use it when you want a new web project to start out type-checked and tested, and to stay yours.

[Quick start](#quick-start) • [Pick your path](#pick-your-path) • [What you get](#what-you-get) • [Known limits](#known-limits) • [Taking an update](#taking-an-update)

<p align="center">
  <img src="starter/docs/screenshot-desktop.png" alt="Example slug generator on a desktop-width screen" width="480">
  <img src="starter/docs/screenshot-phone.png" alt="Example slug generator on a phone-width screen" width="250">
</p>

## Quick start

You need Node 26 and npm 11. Installing dependencies and the browser needs network access.

**1. Clone and copy the starter.** Only `starter/` is copied. Set `NEW` to a path that does not exist yet:

```bash
git clone https://github.com/brendan-in-tech/bit-kit.git
NEW=my-product; [ ! -e "$NEW" ] && rsync -a --exclude .git --exclude node_modules --exclude dist --exclude test-results --exclude playwright-report --exclude '*.tsbuildinfo' --exclude '.env*' --exclude '*.pem' --exclude '*.key' --exclude .DS_Store bit-kit/starter/ "$NEW"/
```

The copy step does nothing (exit status 1) if `NEW` already exists.

**2. Install and verify.** In the new folder:

```bash
cd "$NEW"
npm ci
npx playwright install chromium
npm run verify
```

All steps passing means the copy is good. `verify` runs the type check, unit tests, production build and a browser smoke test of the built output (desktop and phone), stopping at the first failure.

**3. Start the development server.**

```bash
npm run dev
```

Then follow [Make it yours](starter/README.md#make-it-yours) to rename the app and replace the example, a small slug generator. Every copy carries that guide.

## Pick your path

| You are building | Do this |
|---|---|
| A small web tool (calculator, form, report, converter) | Copy `starter/` |
| A content-only page | Plain HTML is enough; take only [BRIEF.md](starter/BRIEF.md) and [RELEASE-CHECKLIST.md](starter/RELEASE-CHECKLIST.md) |
| Something needing accounts, a database or payments | Copy it for the front end; add those only when the brief requires them |
| Apple, Expo, macOS, extension or Python | Use the platform's own template plus [ADOPTING.md](ADOPTING.md) |
| Changing an existing product | [ADOPTING.md](ADOPTING.md). Do not replace its stack |

## What you get

```text
starter/
├── BRIEF.md               what you are building
├── LICENSE                MIT, travels with each copy
├── RELEASE-CHECKLIST.md   work through before release
├── STARTER.md             where the copy came from, tooling licences
├── AGENTS.md, CLAUDE.md   instructions for coding agents
├── index.html             page markup
├── src/
│   ├── config.ts          app name
│   ├── domain/            logic (example: slug.ts)
│   └── ui/                main.ts, style.css, tokens.css
├── tests/unit/            node:test unit tests
├── e2e/                   Playwright browser tests
└── .github/workflows/     verify.yml
```

Colours, font, spacing and radius are CSS variables in `src/ui/tokens.css`.

## Supported versions

| Tool | Version |
|---|---|
| Node | `^26` (pinned 26.11.1) |
| npm | 11 |
| Vite | 8.4.4 |
| TypeScript | 7.1.2 |
| Playwright | 1.66.1 |
| Chromium | the build from that Playwright release |

## Known limits

- Tested on macOS only. The GitHub Actions workflow has never been run; it activates when a copy is pushed to GitHub.
- Chromium only. No Safari or Firefox coverage, and the phone test is an emulation.
- No automated accessibility audit; the smoke test covers labels, keyboard use, focus, error state and 320 px width.
- No linter or formatter.
- The example has no persistence, routing or backend.
- npm 11 warns that `fsevents` has an install script it has not been told to allow. Install and verify pass anyway; no action was taken.
- Most build tooling is MIT or Apache-2.0. Vite's CSS compiler, `lightningcss`, is MPL-2.0 (build time only).

## Taking an update

Copies never update themselves. When you make a copy, note the commit you copied from in its `STARTER.md` (`git -C bit-kit rev-parse --short HEAD`). Later, see what changed in the starter:

```bash
git -C bit-kit pull
git -C bit-kit diff <copied-commit> HEAD -- starter
```

Apply the parts you want by hand, run `npm ci` and `npm run verify`, and record the new commit. For dependency security fixes, update your project directly; do not wait for the starter.

## License

[MIT](LICENSE). Each copy carries its own [license file](starter/LICENSE).
