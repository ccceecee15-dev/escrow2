# SmartEscrow

Real estate escrow platform POC: Developer onboards Bank + Buyer onto a smart-contract escrow; Auditor inspects construction milestones; Bank releases funds automatically on sign-off.

## Run & Operate

- `PORT=5000 BASE_PATH=/ pnpm --filter @workspace/escrow-platform run dev` — frontend (port 5000)
- `PORT=3000 pnpm --filter @workspace/api-server run dev` — API server (port 3000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks / Zod schemas from OpenAPI spec
- `pnpm --filter db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL`, `PORT`, `BASE_PATH`

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- **Frontend**: React 19, Vite 7, Tailwind CSS 4, Radix UI, TanStack Query v5, Wouter, Framer Motion
- **API**: Express 5
- **DB**: PostgreSQL + Drizzle ORM, drizzle-zod, Zod
- **API codegen**: Orval (from `lib/api-spec/openapi.yaml`)

## Where things live

```
Web-App-Prototype/
  artifacts/
    escrow-platform/src/
      context/AppContext.tsx   ← global flow state (role, onboardedParties, contractDeployed, escrowFunded, inspectionApproved)
      pages/                   ← Login, Dashboard, Upload, Extraction, Rules, Onboard,
                                  ContractDetail, Funding, Inspection, Release, Audit
      components/              ← Layout (role-aware sidebar), FrostedCard, MilestoneCard, WalletCard, …
      lib/mockData.ts          ← demo contracts (CTR-9011-C = primary demo)
      AppRouter.tsx            ← all Wouter routes
    api-server/                ← Express backend
  lib/
    db/src/schema/             ← Drizzle schema (source of truth)
    api-spec/openapi.yaml      ← OpenAPI spec (source of truth)
    api-client-react/          ← generated React Query hooks
    api-zod/                   ← generated Zod schemas
```

## Architecture decisions

- **Role-based nav**: Layout.tsx selects sellerNav / buyerNav / bankNav / auditorNav from `selectedRole` — each role only sees their relevant steps.
- **Context-driven flow state**: `contractDeployed`, `escrowFunded`, `inspectionApproved`, `onboardedParties` live in AppContext so all pages react to flow progress without API calls.
- **Mock-first POC**: Contract data comes from `mockData.ts`. Swap for `useQuery` hooks to go live.
- **OpenAPI-driven backend**: API spec defined first; hooks/schemas auto-generated via Orval.
- **Vite config**: requires `PORT` and `BASE_PATH` env vars — always pass them when starting the dev server.

## Product

- **Seller / Developer**: Upload PDF → AI extracts clauses → Rule Engine → Deploy on-chain → Onboard Bank + Buyer + (optional) Auditor → track milestones.
- **Buyer**: Receives invite → views contract summary → funds escrow (USDC transfer animation) → monitors construction progress.
- **Bank / Escrow**: Holds funds in custody → fund-release action appears after Auditor approves.
- **Auditor / Inspector**: Reviews construction evidence photos → approves / rejects each milestone → issues completion report → triggers bank release.

## User preferences

- Dark theme, violet primary (#7c3aed), frosted-glass cards (FrostedCard component)
- Tight 11-12 px body copy, 10 px uppercase section labels with wide tracking
- Animated active nav indicator via Framer Motion `layoutId="activeNav"`

## Gotchas

- Vite throws if `PORT` or `BASE_PATH` are not set — always pass both when starting the dev server.
- Onboard.tsx is a manually created file (not generated) — confirm AppRouter.tsx imports it from `@/pages/Onboard`.
- Primary demo contract: `CTR-9011-C` (Riverfront Development Phase 1, $8.5M, Austin TX).
- `scripts/post-merge.sh` runs `pnpm install --frozen-lockfile` and db push automatically on merge.

## Pointers

- Skills: `react-vite`, `database`, `environment-secrets`, `deployment`
- Tailwind 4: uses CSS variables, not `tailwind.config.js`
