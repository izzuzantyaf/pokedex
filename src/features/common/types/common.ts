export interface PaginationParams {
  limit?: number
  offset?: number
}

export interface PokemonSummary {
  name: string
  url: string
}

export interface NamedAPIResourceList {
  count: number
  next: string | null
  previous: string | null
  results: PokemonSummary[]
}
