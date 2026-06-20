# Agent Notes

- Use `pnpm`, not `npm` or `yarn`.
- Prefer existing scripts such as `pnpm verify`, `pnpm test`, `pnpm lint`, and `pnpm format`.
- Before changing tool/library configuration, check relevant docs in `.repos/` when available.
- Use package CLIs for confirmation when useful, e.g. `pnpm exec <tool> --help` or `-h`.
- Keep changes small, explicit, and consistent with the existing monorepo structure.
