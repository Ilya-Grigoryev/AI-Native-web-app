---
name: "Phase 2: Page Layout (Header, Main, Footer)"
overview: Build the application shell using Tailwind CSS, ensuring SSR boundaries.
todos:
  - id: 5a8b9c1d-1234-4edf-a1b2-3c4d5e6f7a8b
    content: "Implement Header.tsx: Must contain a logo placeholder and a dummy navigation with 3 items."
    status: completed
  - id: 8b7c6d5e-2345-4fed-b2c3-4d5e6f7a8b9c
    content: "Implement Footer.tsx: 3 columns (Column 1: logo, Column 2: nav items, Column 3: dummy contact info)."
    status: completed
  - id: 1c2d3e4f-3456-4edc-c3d4-5e6f7a8b9c0d
    content: Update root layout.tsx to include the Header, a <main> wrapper for children, and the Footer.
    status: completed
  - id: 4e5f6a7b-4567-4dcb-d4e5-6f7a8b9c0d1e
    content: Style everything using Tailwind CSS.
    status: completed
isProject: false
---

# Phase 2: Page Layout

## Objective

Create a responsive page layout consisting of a Header, Main content area, and Footer.

## Rules

- Strictly follow `@ai-native.mdc` (or `@.cursorrules`).
- Maintain strict Next.js SSR boundaries: no `window` or `localStorage` usage in these layout components to prevent hydration mismatches.
- Keep the `Main` section empty for now.

## Completion

Once the layout renders without errors in the browser, STOP. Do not start building the grid component yet. Say: "Phase 2 layout is complete. Awaiting human visual review and commit."