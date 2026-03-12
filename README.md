# AI-Driven Development Showcase: Responsive Grid & API

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=flat&logo=tailwind-css)
![Vitest](https://img.shields.io/badge/Vitest-Testing-729B1B?style=flat&logo=vitest)
![Playwright](https://img.shields.io/badge/Playwright-E2E-2EAD33?style=flat&logo=playwright)

This repository showcases a modern, responsive frontend application built with Next.js. It features external API integration, client-side filtering with strict performance constraints, and comprehensive automated testing.

Beyond the technical stack, this project was developed to demonstrate an **AI-Native Engineering Workflow**. It illustrates how to effectively orchestrate AI agents (via Cursor) using declarative state-machine plans and strict "Human-in-the-Loop" guardrails.

---

## Getting Started

Follow these simple steps to set up and run the application locally.

### 1. Prerequisites
Ensure you have Node.js (v18 or higher) installed on your machine.

### 2. Installation
Clone the repository and install the dependencies:
```bash
git clone https://github.com/Ilya-Grigoryev/AI-Native-web-app.git
cd AI-Native-web-app
npm install
```

### 3. Running the Development Server
Start the Next.js development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## Testing

Quality assurance was a primary focus of this assessment. The project includes both Unit and End-to-End (E2E) tests.

**Run Unit Tests (Vitest):**
Tests the 300ms debounce hook and the pure filtering logic (>= 3 characters).
```bash
npm run test:unit
```

**Run E2E Tests (Playwright):**
Tests the responsive grid layout (1, 2, and 3 columns) and card navigation.
*Note: If running Playwright for the first time, you may need to install the browsers via `npx playwright install`.*
```bash
npm run test:e2e
# or npx playwright test
```

---

## Features & Requirements Implemented

- **Page Layout:** Fully responsive layout containing a Header, Main content area, and a 3-column Footer. Dummy navigation links use `href="#"` to prevent unnecessary routing overhead.
- **Responsive Grid:** The Pokemon data is displayed in a grid that seamlessly adapts to different viewports:
  - Mobile: 1 column
  - Tablet: 2 columns
  - Desktop: 3 columns
- **API Integration (PokeAPI):** Implements a two-step data fetching mechanism (List -> Details) to retrieve both core data and high-quality sprite images.
- **Optimized Search:** A client-side text search with strict performance rules:
  - **300ms Debounce:** Prevents excessive re-rendering while typing.
  - **3-Character Threshold:** Filtering logic only triggers when the user inputs 3 or more characters.
- **Type Safety:** Strict TypeScript interfaces and `Zod` schemas validate all external API responses.

---

## Technical Excellence & AI-Native Workflow

This project was built to showcase modern AI-facilitated development. Instead of unstructured prompting, the AI agent was guided by a deterministic state-machine architecture.

### AI-Facilitated Development Cycle

```mermaid
sequenceDiagram
    participant Dev as Human (Reviewer)
    participant AI as Cursor Agent
    participant Plan as Phase Plan (.md)
    participant Rules as .cursor/rules

    Dev->>AI: "Execute Phase N"
    activate AI
    AI->>Plan: Read tasks & criteria
    AI->>Rules: Apply strict boundaries (SSR, Zod)
    AI->>AI: Generate Code
    AI-->>Dev: STOP & REVIEW
    deactivate AI
    
    Dev->>Dev: Manual QA & Run Tests
    Dev->>Git: Commit (Meaningful history)
    Dev->>AI: "Proceed to Phase N+1"
```

### The 5-Phase Execution Plan
The development was split into 5 isolated `.md` plan files (located in `.cursor/plans/`). Each file acted as a strict boundary for the AI, containing specific `todos` and mandatory `STOP & REVIEW` checkpoints. This prevented LLM runaway execution and ensured human oversight.

1. **Phase 1: Setup:** Next.js architecture, Zod schemas, and test environments.
2. **Phase 2: Layout:** SSR-safe Tailwind UI (Header/Footer).
3. **Phase 3: Grid & API:** Complex two-step PokeAPI fetching and responsive mapping.
4. **Phase 4: Search:** Strict business rules (>= 3 chars) and `useDebounce` hook.
5. **Phase 5: QA:** Comprehensive test suites using Vitest and Playwright.

### Guardrails & Technical Standards

- **Next.js Hydration & SSR:** Strict enforcement of SSR/CSR boundaries. The project rules prohibit accessing browser-only APIs (window, document) during the initial render and mandate the use of `'use client'` only for interactive state-driven components.
- **External Knowledge (Context7 MCP):** To ensure the use of the latest Next.js App Router and Tailwind CSS features, the workflow mandates triggering external documentation context (Context7) during code generation. This prevents "AI hallucinations" caused by outdated training data.
- **Strict Data Integrity:** Every external API response is funneled through **Zod schemas** before reaching the UI, ensuring the application never crashes due to unexpected data structures.