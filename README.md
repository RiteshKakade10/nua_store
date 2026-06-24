# NUA — Curated Essentials

A premium mini e-commerce app built for the NUA frontend assignment.

## Setup

```bash
git clone <repo>
cd nua-store
npm install
npm run dev       # http://localhost:5173
npm run build     # production build
```

Requires **Node 18+**.

## Stack

React 18 + TypeScript · Vite · SCSS Modules · React Router v6 · Fake Store API · localStorage

## Folder Structure

```
src/
├── components/   — Navbar, CartDrawer
├── context/      — CartContext (useReducer + localStorage)
├── data/         — static variant config
├── hooks/        — useFetch
├── pages/        — ProductListing, ProductDetail
├── styles/       — _variables.scss, global.scss
└── types/        — shared TS interfaces
```

## Features

- Responsive product grid (4-col → 2-col on mobile) with category filter + sort
- Product detail with image gallery, colour swatches, size states (available / low / sold-out), quantity picker
- Variant state synced to URL (`?color=Onyx&size=M`) — deep-linkable
- Cart drawer — adjust qty, remove items, subtotal + total
- localStorage cart persistence across refreshes
- Loading skeletons + error states

See `DECISIONS.md` for architectural rationale.
