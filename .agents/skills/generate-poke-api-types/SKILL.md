---
name: generate-poke-api-types
description: Generates TypeScript types for PokéAPI based on its OpenAPI spec using openapi-typescript.
---

# Generate PokéAPI Types Skill

This skill provides resources and scripts to generate TypeScript types from the PokéAPI OpenAPI specification.

## When to use this skill
- Use this skill when you need to access PokéAPI resources with strict TypeScript safety.
- Use it if the PokéAPI OpenAPI specification changes or if you need to regenerate the types file (`src/features/common/types/pokeapi.ts`).

## Directory Layout
```
generate-poke-api-types/
  SKILL.md                  # This file
  resources/
    openapi.yml             # The downloaded PokéAPI OpenAPI 3.1.0 specification
  scripts/
    generate.sh             # Helper bash script to execute the generation
```

## How to use it

### Standard Generation
To generate/regenerate the PokéAPI TypeScript types file at the default location (`src/features/common/types/pokeapi.ts`), run:

```bash
./.agents/skills/generate-poke-api-types/scripts/generate.sh
```

### Custom Output Location
To output the types to a custom path (e.g., `src/features/pokemon/types.ts`), pass the relative or absolute path as an argument:

```bash
./.agents/skills/generate-poke-api-types/scripts/generate.sh src/features/pokemon/types.ts
```

### Direct CLI Execution
Alternatively, you can run `openapi-typescript` directly using `npx`:

```bash
npx openapi-typescript .agents/skills/generate-poke-api-types/resources/openapi.yml -o src/features/common/types/pokeapi.ts
```

## How to Use Generated Types

The types are encapsulated under the `PokeApi` namespace, containing nested collections like `paths`, `components`, and `operations`.

Since the types are barreled in `src/features/common/types/index.ts` and re-exported in the main common entrypoint `src/features/common/index.ts`, you can import them cleanly from the feature level.

### Importing Schema Definitions
To use a schema definition from the PokéAPI spec:

```typescript
// Import directly from the common feature barrel
import type { PokeApi } from "@/features/common"

// Extract specific schema types from the PokeApi namespace
export type PokemonDetail = PokeApi.components["schemas"]["PokemonDetail"]
export type PokemonSummary = PokeApi.components["schemas"]["PokemonSummary"]
export type AbilityDetail = PokeApi.components["schemas"]["AbilityDetail"]
```

### Typing API Client Responses
If you are using `ky` or another client to fetch data, type the JSON response:

```typescript
import { pokeApi } from './toolkits'
import type { PokeApi } from './types' // Relative import from within features/common

export function getPokemonDetail(idOrName: string) {
  return {
    queryKey: ['pokemon', idOrName],
    queryFn: () =>
      pokeApi
        .get(`pokemon/${idOrName}`)
        .json<PokeApi.components["schemas"]["PokemonDetail"]>(),
  }
}
```


