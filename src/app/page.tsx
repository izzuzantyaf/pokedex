import { Suspense } from 'react'

import { BrowseHeader } from '@/features/pokemons/components/BrowseHeader'
import { PokemonGrid } from '@/features/pokemons/components/PokemonGrid'

export default function BrowsePage() {
  return (
    <div className="flex min-h-full flex-col bg-background">
      <BrowseHeader />
      <Suspense fallback={null}>
        <PokemonGrid />
      </Suspense>
    </div>
  )
}
