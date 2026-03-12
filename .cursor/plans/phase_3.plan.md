---
name: "Phase 3: Grid, Cards & PokeAPI Integration"
overview: Fetch data from PokeAPI and render it in a responsive grid. Handles PokeAPI specific pagination/details logic.
todos:
  - id: 9f8e7d6c-5678-4cba-e5f6-7a8b9c0d1e2f
    content: "Implement API Client (src/lib/api.ts): Fetch a list of at least 20 items from 'https://pokeapi.co/api/v2/pokemon'."
    status: completed
  - id: 1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d
    content: "CRITICAL DATA FETCHING: The initial list API only returns {name, url}. You MUST fetch the individual detail URL for each Pokemon to extract the 'sprites.front_default' for the image, and some flavor text or types for the description."
    status: completed
  - id: 2b3c4d5e-6f7a-8b9c-0d1e-2f3a4b5c6d7e
    content: "Create a Zod schema to validate the final mapped array. It must strictly match the CardItem interface: id, title, imageUrl, description, url."
    status: completed
  - id: 2a3b4c5d-6789-4bac-f6a7-8b9c0d1e2f3a
    content: Create src/components/grid/Card.tsx. Use Next.js <Image> component for optimized images. Truncate description with Tailwind 'line-clamp-2'.
    status: completed
  - id: 8a9b0c1d-8901-4cba-b8c9-0d1e2f3a4b5c
    content: "Create src/components/grid/DataGrid.tsx. Map over the CardItem array. Grid classes: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'."
    status: completed
  - id: 1b2c3d4e-9012-4dcb-c9d0-1e2f3a4b5c6d
    content: Render the DataGrid in the main page. Fetch data securely avoiding hydration mismatches.
    status: completed
isProject: false
---

# Phase 3: Grid, Cards & PokeAPI Integration

## Objective

Implement the main content area with a responsive grid displaying validated data fetched from PokeAPI.

## Rules

- Strictly follow `@ai-native.mdc`.
- You MUST handle the two-step fetching process of PokeAPI (List -> Details) to get images.
- Ensure strict type safety with Zod.

## Completion

Once the grid is populated with PokeAPI data (including valid images) and the layout adapts correctly, STOP. Say: "Phase 3 complete. Please test grid responsiveness and commit."