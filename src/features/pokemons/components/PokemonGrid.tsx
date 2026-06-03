'use client'

import { useInfiniteQuery } from '@tanstack/react-query'
import { Search, X } from 'lucide-react'
import { parseAsString, useQueryState } from 'nuqs'
import { useCallback, useEffect, useMemo, useRef } from 'react'

import { Input, Skeleton } from '@/features/common'
import { pokemonListPageQueryOptions } from '../services'
import { getTypeBgClass } from '../toolkits'
import type { PokemonDetail } from '../types'
import { PokemonCard } from './PokemonCard'

const PAGE_SIZE = 20
const MAX_POKEMON = 100_000

const FILTER_TYPES = [
  'all',
  'fire',
  'water',
  'grass',
  'electric',
  'normal',
  'ice',
  'fighting',
  'poison',
  'ground',
  'flying',
  'psychic',
  'bug',
  'rock',
  'ghost',
  'dragon',
  'dark',
  'steel',
  'fairy',
] as const

export function PokemonGrid() {
  const [search, setSearch] = useQueryState(
    'search',
    parseAsString.withDefault(''),
  )
  const [activeType, setActiveType] = useQueryState(
    'type',
    parseAsString.withDefault('all'),
  )
  const loadMoreRef = useRef<HTMLDivElement>(null)
  const activeTypeRef = useRef<HTMLButtonElement>(null)
  const initialScrollDone = useRef(false)

  const pokemonListQuery = useInfiniteQuery({
    queryKey: ['pokemonInfiniteList'],
    queryFn: async (context) => {
      const { pageParam = 0 } = context
      const opts = pokemonListPageQueryOptions(pageParam, PAGE_SIZE)
      if (!opts.queryFn) throw new Error('No queryFn defined')

      // Call the original queryFn, we need to cast to any to bypass the strict context checking
      // since we are forwarding the call from an infinite query to a standard query option
      return (opts.queryFn as any)(context) as Promise<{
        count: number
        next: string | null
        pokemons: PokemonDetail[]
      }>
    },
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      const loaded = allPages.length * PAGE_SIZE
      if (loaded >= MAX_POKEMON) return undefined
      if (!lastPage.next) return undefined
      return loaded
    },
  })

  const allPokemons = useMemo(() => {
    if (!pokemonListQuery.data) return []
    return pokemonListQuery.data.pages.flatMap((page) => page.pokemons)
  }, [pokemonListQuery.data])

  const filteredPokemons = useMemo(() => {
    let list = allPokemons

    if (search.trim()) {
      const q = search.toLowerCase().trim()
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || String(p.id).includes(q),
      )
    }

    if (activeType !== 'all') {
      list = list.filter((p) => p.types.some((t) => t.type.name === activeType))
    }

    return list
  }, [allPokemons, search, activeType])

  const handleLoadMore = useCallback(() => {
    if (pokemonListQuery.hasNextPage && !pokemonListQuery.isFetchingNextPage) {
      pokemonListQuery.fetchNextPage()
    }
  }, [pokemonListQuery])

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const el = loadMoreRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          handleLoadMore()
        }
      },
      { rootMargin: '200px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [handleLoadMore])

  // Auto-scroll to active type filter
  useEffect(() => {
    if (activeTypeRef.current && !initialScrollDone.current) {
      activeTypeRef.current.scrollIntoView({
        behavior: 'auto',
        block: 'nearest',
        inline: 'center',
      })
      initialScrollDone.current = true
    } else if (activeTypeRef.current && initialScrollDone.current) {
      activeTypeRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      })
    }
  }, [])

  return (
    <div className="flex flex-1 flex-col px-4 pb-6 pt-4 max-w-3xl mx-auto w-full">
      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-foreground/50" />
        <Input
          id="pokemon-search"
          placeholder="Search Pokémon..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 pr-9"
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch('')}
            className="absolute right-3 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-foreground/50 hover:bg-foreground/10 hover:text-foreground"
            aria-label="Clear search"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      {/* Type filters */}
      <div className="mb-4 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {FILTER_TYPES.map((type) => {
          const isActive = activeType === type
          return (
            <button
              key={type}
              ref={isActive ? activeTypeRef : null}
              type="button"
              onClick={() => setActiveType(type)}
              className={`shrink-0 rounded-base border-2 border-border px-3 py-1 text-xs font-heading uppercase tracking-wide transition-all ${
                isActive
                  ? type === 'all'
                    ? 'bg-[#FFDE00] text-black shadow-shadow'
                    : `${getTypeBgClass(type)} text-white shadow-shadow`
                  : 'bg-secondary-background text-foreground hover:bg-background'
              }`}
            >
              {type}
            </button>
          )
        })}
      </div>

      {/* Grid */}
      {pokemonListQuery.isLoading ? (
        <div className="grid grid-cols-2 gap-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton
              key={`skel-${
                // biome-ignore lint/suspicious/noArrayIndexKey: it's fine
                i
              }`}
              className="h-52"
            />
          ))}
        </div>
      ) : pokemonListQuery.isError ? (
        <div className="flex flex-1 items-center justify-center">
          <p className="text-red-500 font-heading">
            Failed to load Pokémon. Please try again.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3">
            {filteredPokemons.map((pokemon) => (
              <PokemonCard key={pokemon.id} pokemon={pokemon} />
            ))}
          </div>

          {filteredPokemons.length === 0 && !pokemonListQuery.isLoading && (
            <div className="flex flex-1 items-center justify-center py-12">
              <p className="text-foreground/50 font-base text-sm">
                No Pokémon found matching your search.
              </p>
            </div>
          )}

          {/* Infinite scroll trigger */}
          <div ref={loadMoreRef} className="h-10" />

          {pokemonListQuery.isFetchingNextPage && (
            <div className="flex justify-center py-4">
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="size-3 animate-bounce rounded-full border-2 border-border bg-main"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
