# Project Specification: Frontend Grid Application

## 1. Project Context & AI-First Approach
This document outlines the architecture, requirements, and technical strategy for the frontend application assessment. Following an **AI-first development philosophy**, this specification was created *before* writing any code. It serves as the strict context and prompt boundary for the AI assistant (Cursor / Claude 3.5 Sonnet) to ensure clean architecture, prevent hallucinations, and maintain focus on quality over quantity.

**Tech Stack:**
* **Framework:** React (Next.js App Router) / TypeScript
* **Styling:** Tailwind CSS
* **Data Source:** PokeAPI (https://pokeapi.co/)
* **Testing:** Vitest (Unit), Playwright (E2E)

---

## 2. Functional Requirements

### 2.1 Layout (Part B)
* **Header:** Must contain a Logo and a navigation menu with 3 dummy items.
* **Main:** Content wrapper for the Grid Component.
* **Footer:** Must be divided into 3 equal columns:
    * Col 1: Logo.
    * Col 2: Repeated main navigation items.
    * Col 3: Dummy contact info (Name, Address, Phone, Email).

### 2.2 Grid & Cards (Part C)
* **Responsiveness:** 1 column on Mobile (`grid-cols-1`), 2 columns on Tablet (`md:grid-cols-2`), 3 columns on Desktop (`lg:grid-cols-3`).
* **Card Content:** Image, Title, Short text description (truncated to max 2 lines using Tailwind's `line-clamp-2`).
* **Interaction:** The entire card must be wrapped in an anchor/link tag forwarding to a specific URL (e.g., Pokemon detail page).

### 2.3 Search & Filtering (Part E)
* **Input:** A text search field for the card title.
* **Behavior:** Trigger search/filtering only after the user types at least **3 characters**.
* **Performance:** Implement a `useDebounce` hook (e.g., 300ms) to prevent excessive state updates or API calls while typing.

---

## 3. Architecture & Component Tree

```text
src/
├── app/
│   ├── page.tsx               # Main entry point (Server Component fetching initial data)
│   └── layout.tsx             # Includes Header and Footer
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── grid/
│   │   ├── DataGrid.tsx       # Client Component handling state & responsive grid
│   │   └── Card.tsx           # UI component for individual item
│   └── ui/
│       └── SearchInput.tsx    # Controlled input component
└── lib/
    ├── api.ts                 # Fetch logic for PokeAPI
    └── hooks/
        └── useDebounce.ts     # Debounce logic for Part E
```

---

## 4. Data Models (TypeScript Interfaces)
To ensure strict typing when fetching from PokeAPI  and passing data to components:
```typescript
// Define the shape of our normalized card data
export interface CardItem {
  id: string;
  title: string;          // Extracted from API name 
  imageUrl: string;       // Extracted from API sprites 
  description: string;    // Dummy text or flavor text (max 2 lines) 
  url: string;            // Link to forward to 
}

// API Response type for PokeAPI list
export interface ApiResponse {
  count: number;
  results: Array<{ name: string; url: string }>;
}
```

---

## 5. Quality Assurance Strategy
As part of the AI-Facilitator workflow, manual repetitive testing is minimized. The AI will be prompted to generate the following tests:

### 1. Unit Testing (Vitest):
- Test the `useDebounce` hook to ensure it delays execution correctly.
- Test the filtering logic to ensure it strictly ignores inputs `< 3` characters.
### 2. E2E Testing (Playwright):
- Verify the responsive grid layout (CSS grid applied correctly).
- Verify that clicking a Card successfully navigates to the assigned URL.



