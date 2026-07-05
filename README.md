# Saga Orchestrator

Dashboard always resolves shared-types → src/ (dev and build alike, via Vite alias + matching tsconfig paths). Orchestrator always resolves → compiled dist/. Only orchestrator requires shared-types pre-built.
Warning: don't copy dashboard's paths+alias pattern into a future app without confirming the target package has an explicit entrypoint file (src/index.ts). It works here specifically because that file exists — moduleResolution: "Bundler" handles implicit directory-index resolution differently than "Node" does, and a package without an explicit entrypoint would silently break this pattern.
Single-service dev (`npm run dev -w apps/orchestrator` or `-w apps/dashboard` alone) requires `shared-types` to have been built at least once first; only root `npm run dev` is self-sufficient.

## Definition of Done

- `npm install` from root succeeds, single lockfile
- `npm run build` builds shared-types → orchestrator → dashboard, no errors
- Fresh clone → `npm install` → `npm run dev` from root: all three processes start, gated correctly, no resolution errors
- Edit `shared-types/src/index.ts` while `npm run dev` is running → orchestrator respawns (`--deps`) and dashboard HMRs, both without manual restart
- `docker compose up -d` brings up Postgres + Kafka
- `/health` responds locally and on Railway
- `npm run lint` clean
- Unverified, pending an actual run: `tsc --noEmit` inside `apps/dashboard` after editing `shared-types/src` with no `dist/` rebuild — confirm zero type errors, proving typecheck and runtime agree
