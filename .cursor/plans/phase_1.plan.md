---
name: "Phase 1: Foundation & Project Setup"
overview: Initialize Next.js architecture, testing tools, and strict data schemas.
todos:
  - id: cb37fcdb-8544-4846-ab75-84b86e40670e
    content: Initialize Next.js (App Router) with TypeScript and Tailwind CSS.
    status: completed
  - id: b5e1f271-44ae-4de7-bbae-10f449324019
    content: Configure Vitest and Playwright for upcoming QA tasks.
    status: completed
  - id: 342efe92-9f6e-431a-82f1-43eb0bc377f8
    content: "Create strict directory structure: src/components/layout, src/components/grid, src/components/ui, src/lib, src/hooks."
    status: completed
  - id: 1cc64751-0726-4966-ac5e-027816dd559f
    content: Define TypeScript interfaces (CardItem, ApiResponse) in src/lib/types.ts.
    status: completed
  - id: 7de4f085-f090-4cd6-8ed6-218a6336510b
    content: Install zod and create a schema to validate PokeAPI responses.
    status: completed
isProject: false
---

# Phase 1: Foundation & Project Setup

## Objective

Initialize the base architecture according to the assessment constraints.

## Rules

- Strictly follow `@ai-native.mdc` (or `@.cursorrules`). 
- No UI components yet. Focus purely on configuration and types.

## Completion

Once these tasks are done, STOP. Do not proceed to any layout or UI tasks. Say: "Phase 1 complete. Awaiting human review and commit."