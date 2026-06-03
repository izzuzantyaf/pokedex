import { queryOptions } from '@tanstack/react-query'

import { pokeApi } from '@/features/common/toolkits'
import type { PokemonDetail } from './types'

export function pokemonDetailQueryOptions(id: string) {
  return queryOptions({
    queryKey: ['pokemonDetail', id],
    queryFn: () => pokeApi.get(`pokemon/${id}/`).json<PokemonDetail>(),
  })
}

export function pokemonListPageQueryOptions(offset: number, limit: number) {
  return queryOptions({
    queryKey: ['pokemonListPage', { offset, limit }],
    queryFn: async () => {
      const list = await pokeApi
        .get('pokemon', {
          searchParams: { offset, limit },
        })
        .json<{
          count: number
          next: string | null
          results: { name: string; url: string }[]
        }>()

      const details = await Promise.all(
        list.results.map((pokemon) =>
          pokeApi.get(`pokemon/${pokemon.name}/`).json<PokemonDetail>(),
        ),
      )

      return {
        count: list.count,
        next: list.next,
        pokemons: details,
      }
    },
  })
}
