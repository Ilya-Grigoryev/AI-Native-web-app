---
name: "Phase 5: Testing & QA"
overview: Prove the quality of the implementation via automated tests.
todos:
  - id: 6c7d8e9f-4567-4fed-b4c5-6d7e8f9a0b1c
    content: Write a Vitest unit test for src/hooks/useDebounce.ts to ensure the delay works correctly.
    status: completed
  - id: 9f0a1b2c-5678-4edc-c5d6-7e8f9a0b1c2d
    content: Write a Vitest unit test to prove the filter logic strictly ignores inputs < 3 characters.
    status: completed
  - id: 2c3d4e5f-6789-4dfe-d6e7-8f9a0b1c2d3e
    content: Write a Playwright E2E test verifying responsive columns (1 on mobile, 2 tablet, 3 desktop).
    status: completed
  - id: 5f6a7b8c-7890-4edf-e7f8-9a0b1c2d3e4f
    content: Write a Playwright E2E test verifying that clicking a card navigates to the assigned URL.
    status: completed
isProject: false
---

# Phase 5: Testing & QA

## Objective

Ensure the reliability and quality of the application by writing automated unit and end-to-end tests.

## Rules

- Strictly follow `@ai-native.mdc`.
- Focus on quality over quantity: write meaningful assertions, not just boilerplate.
- Ensure all tests pass without console warnings or errors.

## Completion

Once all Vitest and Playwright tests are written and pass successfully, STOP. Say: "Phase 5 complete. Run test suites to verify and finalize the assessment."