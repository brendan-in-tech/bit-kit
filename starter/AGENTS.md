# Agent instructions

- Read `BRIEF.md` first. Work only on its core job; its exclusions are binding.
- Run `npm run verify` before reporting completion. Report failed and unrun checks.
- Rules and pure logic in `src/domain/`, user flow in `src/ui/`. Add an adapter folder only when a real storage, network or purchase boundary exists.
- No new paid service, deploy, login, analytics or real user data without the owner's approval. No secrets in the repository.
- The owner decides offer and scope; agents implement within it. Have changes checked independently where you can.
- Before UI work, use a design skill if one is installed: `ui-taste` for app screens, `design-taste-frontend` for public or landing pages. It does not widen the brief.
- Setup and commands: `README.md`.
