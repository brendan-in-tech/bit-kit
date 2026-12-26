# Release checklist

- [ ] `BRIEF.md` is current; shipped scope matches it
- [ ] Verify command passes on a clean install; commit and tag recorded
- [ ] Manual checks named in the brief done on real devices
- [ ] Lockfile reviewed: `npm audit` (or the platform equivalent) and licences
- [ ] No secrets, personal data or test fixtures in the build output
- [ ] Data statement is true: inspect network requests
- [ ] Rollback version identified and the steps tried once
- [ ] Support contact visible to users
- [ ] Host or store terms allow commercial use
- [ ] Owner approved publishing, price and terms
- [ ] After release: smoke-test the live result
