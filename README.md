# ⚡️ Neo-Brutalist Pokédex

A mobile-first Pokédex web application featuring a bold, neo-brutalist theme. The app communicates directly with the [PokéAPI](https://pokeapi.co/) REST interface to browse, filter, search, and view detailed statistics of Pokémon.

## Run on local

1. **Install Bun** 
   [Bun](https://bun.sh)
2. **Run this command**:
   ```bash
   git clone https://github.com/izzuzantyaf/pokedex.git && cd pokedex && bun install && bun dev
   ```
3. **Open the Application**:
   Open [http://localhost:3000](http://localhost:3000) with your browser to browse the Pokédex.

---

## ✨ Features

- **Infinite Scrolling**: Automatically loads more Pokémon as the user scrolls, providing a smooth and unbounded browsing experience.
- **Dynamic Type Filtering**: Categorize and view Pokémon by their elemental types (Fire, Water, Grass, Electric, etc.) with custom type-themed badges.
- **Interactive Search**: Instantly find Pokémon by name or National Pokédex ID.
- **Deep Stats & Details**: View detailed stats (HP, Attack, Defense, Special Attack, Special Defense, Speed) mapped to stylized, colored progress indicators, alongside attributes like height, weight, and abilities.
- **Shareable URL State**: Search terms and type filters are synchronized directly to the browser URL (powered by `nuqs`), enabling seamless page reloads and link sharing.
- **Neo-Brutalist Aesthetic**: Styled with thick shadows, high-contrast borders, raw design layouts, curated HSL/OKLCH color palettes, and modern typography (Space Grotesk & Inter).

---

## 🛠 Tech Stack

- **Framework**: [Next.js 16.2 (App Router)](https://nextjs.org/) & [React 19](https://react.dev/)
- **Data Fetching**: [TanStack Query (React Query) v5](https://tanstack.com/query/latest) for efficient caching, pagination, and API sync.
- **HTTP Client**: [Ky](https://github.com/sindresorhus/ky) for lightweight, promise-based fetch calls.
- **Styling**: [TailwindCSS v4](https://tailwindcss.com/) with native OKLCH theme properties and custom animations via `tw-animate-css`.
- **UI Components**: [Base UI](https://base-ui.com/) and [Shadcn UI](https://ui.shadcn.com/) primitives custom-tailored for neo-brutalist designs.
- **URL State**: [Nuqs](https://nuqs.dev/) for type-safe query parameter sync.
- **Linter & Formatter**: [Biome](https://biomejs.dev/) for ultra-fast formatting and linting.
- **Git Hooks**: [Husky](https://typicode.github.io/husky/) & [Lint-Staged](https://github.com/okonet/lint-staged) for automatic code verification on commits.

---

## 📁 Project Architecture

The codebase follows a modular domain-driven structure under `src/`:

```
src/
├── app/                      # Next.js App Router (pages & global layouts)
│   ├── pokemons/[id]/        # Pokemon Detail dynamic page
│   ├── globals.css           # Styling, OKLCH color variables & CSS-in-JS theme overrides
│   ├── layout.tsx            # Main HTML layout, fonts (Space Grotesk + Inter)
│   ├── page.tsx              # Home / Browse page
│   └── providers.tsx         # React Query Context provider
│
└── features/                 # Modular feature domains
    ├── common/               # Shared logic and UI components
    │   ├── components/       # Reusable UI primitives (Button, Input, Card, Badge, Skeleton)
    │   ├── constants.ts      # Shared application constants
    │   ├── toolkits.ts       # Ky instance (pokeApi client) & cn helper
    │   └── services.ts       # Shared React Query helpers
    │
    └── pokemons/             # Pokemon-specific domain
        ├── components/       # Grid, cards, details, stats, header
        ├── services.ts       # Query options factories (pokemonListPage, pokemonDetail)
        ├── toolkits.ts       # Color mapping, name capitalizers, image path builders
        └── types.ts          # Pokemon & API types mapping PokeAPI payloads
```

---

## 📝 Available Scripts

Inside this project, you can run the following commands:

- `bun dev` - Runs the application in development mode.
- `bun build` - Compiles the production application bundle.
- `bun start` - Launches the production-built Next.js server.
- `bun lint` - Performs fast static analysis and linting checks using Biome.
- `bun format` - Rewrites files to match formatting rules automatically.
