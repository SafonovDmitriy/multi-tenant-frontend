# Multi-Tenant Frontend Architecture

A minimal multi-tenant frontend with one shell app and one brand theme package, built as a pnpm monorepo.

## Project Structure

```
multi-tenant-frontend/
├── apps/
│   └── player-shell/          # React + Vite shell application
│       └── src/
│           ├── api/            # API adapters with mocks
│           ├── components/     # Shared shell components (Layout, states)
│           ├── contexts/       # TenantContext (brandId, locale, currency)
│           ├── pages/          # Home, Login, Billing
│           ├── styles/         # Global CSS
│           └── themes/         # Fallback theme
├── themes/
│   └── theme-tenant-alpha/     # Alpha brand theme package
│       └── src/
│           ├── components/     # BrandButton, BrandCard
│           ├── tokens.css      # Design tokens (CSS custom properties)
│           └── theme.config.ts # Theme configuration
├── ARCHITECTURE.md
├── DECISIONS.md
└── README.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) >= 18
- [pnpm](https://pnpm.io/) >= 8

## Quick Start

```bash
# 1. Navigate to project root
cd multi-tenant-frontend

# 2. Install dependencies
pnpm install

# 3. Start the dev server
pnpm dev
```

The app will open at **http://localhost:3000**.

## Available Scripts

| Command              | Description                              |
| -------------------- | ---------------------------------------- |
| `pnpm dev`           | Start Vite dev server for player-shell   |
| `pnpm build`         | Build theme package + shell app          |
| `pnpm lint`          | Type-check all packages                  |
| `pnpm test`          | Run tests across packages                |

## Demo Features

- **Tenant Switcher**: Use the top bar to switch between "Acme Corp" and "Sunset" brand
- **Locale/Currency**: Change locale and currency settings
- **Login**: Form with validation. Demo credentials: `test@gmail.com` / `password123`
- **Billing**: Full billing flow with loading, error, and empty states

## Adding a New Theme

1. Create a new directory under `themes/` (e.g. `theme-tenant-beta/`)
2. Copy `theme-tenant-alpha/` as a starting point
3. Update `tokens.css` with new brand colors
4. Update `theme.config.ts` with new configuration
5. Register the new theme in `TenantContext.tsx`'s `themeRegistry`
6. Add the theme as a dependency in `player-shell/package.json`
