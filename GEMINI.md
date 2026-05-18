# GEMINI.md - harmonycarlberg.com

This document serves as the foundational guide and technical context for Gemini CLI interactions
within the `harmonycarlberg.com` repository.

## Project Overview

`harmonycarlberg.com` is a personal portfolio and technical blog built with **Astro**. It is designed
as a high-performance, accessible, and standards-compliant web application, serving as both a
content hub and an architectural reference for modern frontend practices.

### Core Technologies

- **Framework:** [Astro](https://astro.build/) (configured for SSR with Vercel)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) (using the `@tailwindcss/vite` integration)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Linting & Formatting:** [Biome](https://biomejs.dev/) (primary),
  [markdownlint-cli2](https://github.com/DavidAnson/markdownlint-cli2) (for MDX/MD)
- **Content:** [MDX](https://mdxjs.com/) via Astro Content Collections
- **Hosting:** [Vercel](https://vercel.com/) (Serverless functions for API routes)

## Building and Running

The project uses `pnpm` as the package manager.

### Key Commands

- **Development:** `pnpm dev` - Starts the local development server at `localhost:4321`.
- **Production Build:** `pnpm build` - Compiles the site for production.
- **Preview Build:** `pnpm preview` - Previews the production build locally.
- **Code Quality Check:** `pnpm check` - Runs Biome to lint and format code.
- **Full QA Pipeline:** `pnpm ci:all` - Runs the complete suite of checks including Biome,
  markdown linting, security audits, dependency health, and license checks.

## Project Architecture & Conventions

### Directory Structure

- `src/components/`: Reusable Astro components.
- `src/layouts/`: Global page layouts.
- `src/content/`: MDX content collections.
- `src/pages/`: File-based routing. Includes standard pages, dynamic routes, and API routes.
- `src/pages/api/`: Serverless functions (e.g., contact form handling).
- `src/styles/`: Global CSS configurations.
- `src/utils/`: Shared helper functions.

### Development Standards

- **Coding Style:** Biome is the authoritative tool for linting and formatting. Adhere to the rules
  defined in `biome.json`.
- **Commits:** Conventional Commits are enforced via `commitlint` and `lefthook`.
- **Type Safety:** TypeScript is used throughout; ensure all new components and utilities are
  properly typed.
- **Accessibility:** Maintain WCAG compliance. Biome's a11y rules should be respected.
- **Content Management:** New blog posts should be added to `src/content/` (once collections are defined).

## Deployment & Infrastructure

- **Hosting:** Deployed on Vercel. Configuration is managed in `vercel.json` (if present) and `astro.config.mjs`.
- **Security:** HTTP Security Headers are strictly enforced. Runtime secrets are managed via Vercel
  environment variables.
