'use client'

import { useQuery } from '@tanstack/react-query'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

import {
  Skeleton,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/features/common'
import { pokemonDetailQueryOptions } from '../services'
import { capitalizeFirst } from '../toolkits'
import { PokemonAbout } from './PokemonAbout'
import { PokemonHeroCard } from './PokemonHeroCard'
import { PokemonStats } from './PokemonStats'

interface PokemonDetailViewProps {
  id: string
}

export function PokemonDetailView({ id }: PokemonDetailViewProps) {
  const searchParams = useSearchParams()
  const queryString = searchParams?.toString()
    ? `?${searchParams.toString()}`
    : ''
  const backHref = `/${queryString}`
  const pokemonDetailQuery = useQuery(pokemonDetailQueryOptions(id))

  if (pokemonDetailQuery.isLoading) {
    return (
      <div className="flex min-h-full flex-col bg-background">
        <div className="border-b-4 border-border bg-secondary-background px-4 py-3">
          <div className="flex items-center gap-3 max-w-3xl mx-auto w-full">
            <Skeleton className="size-10" />
            <Skeleton className="h-7 w-40" />
          </div>
        </div>
        <div className="p-4 space-y-4 max-w-3xl mx-auto w-full">
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-48 w-full" />
        </div>
      </div>
    )
  }

  if (pokemonDetailQuery.isError || !pokemonDetailQuery.data) {
    return (
      <div className="flex min-h-full flex-col items-center justify-center bg-background p-8">
        <p className="text-lg font-heading text-red-500">
          Failed to load Pokémon
        </p>
        <Link
          href={backHref}
          className="mt-4 rounded-base border-2 border-border bg-main px-4 py-2 text-sm font-heading text-main-foreground shadow-shadow transition-all hover:translate-x-boxShadowX hover:translate-y-boxShadowY hover:shadow-none"
        >
          Back to Pokédex
        </Link>
      </div>
    )
  }

  const pokemon = pokemonDetailQuery.data

  return (
    <div className="flex min-h-full flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b-4 border-border bg-secondary-background px-4 py-3">
        <div className="flex items-center gap-3 max-w-3xl mx-auto w-full">
          <Link
            href={backHref}
            className="flex size-10 items-center justify-center rounded-base border-2 border-border bg-secondary-background shadow-shadow transition-all hover:translate-x-boxShadowX hover:translate-y-boxShadowY hover:shadow-none"
            aria-label="Go back"
          >
            <ArrowLeft className="size-5" />
          </Link>
          <h1 className="text-xl font-heading tracking-tight uppercase">
            {capitalizeFirst(pokemon.name)}
          </h1>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 p-4 space-y-4 max-w-3xl mx-auto w-full">
        <PokemonHeroCard pokemon={pokemon} />

        <Tabs defaultValue="stats" className="w-full">
          <TabsList>
            <TabsTrigger value="about" className="flex-1">
              About
            </TabsTrigger>
            <TabsTrigger value="stats" className="flex-1">
              Stats
            </TabsTrigger>
          </TabsList>

          <TabsContent value="about">
            <PokemonAbout pokemon={pokemon} />
          </TabsContent>

          <TabsContent value="stats">
            <PokemonStats pokemon={pokemon} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
