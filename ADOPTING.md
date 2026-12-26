# Adopting the kit in an existing product

Keep the product's stack. Take three things:

1. **Brief.** Copy `starter/BRIEF.md` in and fill it from what already ships.
2. **One verify command.** Wrap the checks you already have, stop on first failure, document it in the README. Do not add a second test runner to get there. Break a test on purpose once to prove the command fails.
3. **Release checklist.** Copy `starter/RELEASE-CHECKLIST.md` in; add platform rows below.

`AGENTS.md`: if the product already has one, add only the lines it is missing. Never overwrite it.

## What stays platform-specific

| Platform | Verify command wraps | Release concerns the web starter does not cover |
|---|---|---|
| SwiftUI (iOS) | `xcodebuild test` with a named simulator | Signing, entitlements, privacy manifest, App Review, TestFlight, permissions on a real device, phased release instead of rollback |
| Expo | type check, unit tests, `npx expo-doctor`, a simulator build | Native modules, config plugins, store credentials, which updates may ship over the air |
| macOS | `xcodebuild test` | Notarization, sandbox entitlements, file access prompts, update channel |
| Browser extension | type check, unit tests, build, load-unpacked smoke test | Manifest permissions, store review, per-browser differences, slow rollback through review |
| Python | `uv run pytest` with `uv.lock` | Interpreter pin, packaging or container, scheduled-job failure alerts |

These are starting points, not tested starters. Executable starters for them are future work.
