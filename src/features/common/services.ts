import { queryOptions } from '@tanstack/react-query'

import { pokeApi } from './toolkits'
import type { NamedAPIResourceList, PaginationParams } from './types'

export function pokemonListQueryOptions(params?: PaginationParams) {
  const limit = params?.limit ?? 20
  const offset = params?.offset ?? 0
  return queryOptions({
    queryKey: ['pokemonList', { limit, offset }],
    queryFn: () =>
      pokeApi
        .get('pokemon', {
          searchParams: { limit, offset },
        })
        .json<NamedAPIResourceList>(),
  })
}
