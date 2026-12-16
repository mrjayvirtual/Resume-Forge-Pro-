# Contributing

Thanks for helping improve Resume Forge Pro.

## Ground rules
- Keep the product name exactly: **Resume Forge Pro**.
- Never commit real API keys or personal data. Use `.env.example` for variable names only.
- Do not describe a feature as live unless it works. Update the README limitations when something changes.
- Scores are heuristic guidance. Do not present them as results from a commercial ATS.

## Local setup

```bash
npm install
npm run dev
```

## Before you open a pull request
1. Run `npm run build` and fix any errors.
2. Test the main flows on a phone-sized screen: build, import, score, export.
3. Check that nothing in `api/` exposes a key or prints environment values.
4. Add a line to `CHANGELOG.md`.

## Branches and commits
- Work on a branch, open a pull request, and keep changes small and reviewable.
- Do not force-push to `main`.
- Write clear commit messages, for example `feat(api): add job leads filter`.

## Reporting a problem
Open an issue with what you expected, what happened and the steps to reproduce it. For security concerns, contact the maintainer directly instead of opening a public issue.

Maintained by MrJayVirtual (Joshua Ikpendu), JayVirtual | MRJAYVIRTUAL Technologies.
