---
name: "Phase 4: Search & Filtering"
overview: Implement client-side filtering with strict performance constraints.
todos:
  - id: 4c5d6e7f-0123-4edc-d0e1-2f3a4b5c6d7e
    content: Create a custom hook src/hooks/useDebounce.ts with a 300ms delay.
    status: completed
  - id: 7f8a9b0c-1234-4fed-e1f2-3a4b5c6d7e8f
    content: "Create src/components/ui/SearchInput.tsx: A controlled input field."
    status: completed
  - id: 0c1d2e3f-2345-4dfe-f2a3-4b5c6d7e8f9a
    content: Integrate SearchInput with DataGrid to filter cards by title.
    status: completed
  - id: 3f4a5b6c-3456-4edf-a3b4-5c6d7e8f9a0b
    content: "CRITICAL: Filter logic must ONLY trigger if input length is >= 3 characters. Otherwise, show full list."
    status: completed
isProject: false
---

# Phase 4: Search & Filtering

## Objective

Implement a text search for the name/title attribute of the card items with strict performance rules.

## Rules

- Strictly follow `@ai-native.mdc`.
- Use `useMemo` for the filtered list to prevent unnecessary re-renders.
- Ensure the input component is safe from hydration errors and properly uses the 'use client' directive if necessary.

## Completion

Once the search works with the 300ms debounce and the 3-character threshold is strictly respected, STOP. Do not write tests yet. Say: "Phase 4 complete. Please test search constraints and commit."