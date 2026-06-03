import Image from 'next/image'

import { Badge } from '@/features/common'
import {
  capitalizeFirst,
  formatPokemonId,
  getPokemonImageUrl,
  getTypeBgClass,
  getTypeLightBgClass,
} from '../toolkits'
import type { PokemonDetail } from '../types'

interface PokemonHeroCardProps {
  pokemon: PokemonDetail
}

export function PokemonHeroCard({ pokemon }: PokemonHeroCardProps) {
  const primaryType = pokemon.types[0]?.type.name ?? 'normal'
  const lightBg = getTypeLightBgClass(primaryType)

  return (
    <div
      className={`relative overflow-hidden rounded-base border-2 border-border shadow-shadow ${lightBg}`}
    >
      <div className="flex flex-col items-center px-6 pb-4 pt-6">
        {/* Overlaid info */}
        <div className="mb-2 flex w-full items-center justify-between">
          <span className="rounded-base border-2 border-border bg-white/90 px-2 py-0.5 text-xs font-heading text-black">
            {formatPokemonId(pokemon.id)}
          </span>
          <span className="text-xs font-heading text-black/60 uppercase">
            {pokemon.species?.name ? capitalizeFirst(pokemon.species.name) : ''}
          </span>
        </div>

        {/* Pokemon artwork */}
        <Image
          src={getPokemonImageUrl(pokemon.id)}
          alt={pokemon.name}
          width={200}
          height={200}
          className="drop-shadow-lg"
          priority
          unoptimized
        />
      </div>

      {/* Type badges */}
      <div className="flex items-center justify-center gap-2 border-t-2 border-border bg-white/50 px-4 py-3">
        {pokemon.types.map((t) => (
          <Badge
            key={t.type.name}
            className={`${getTypeBgClass(t.type.name)} text-white px-3 py-1 text-xs`}
          >
            {t.type.name.toUpperCase()}
          </Badge>
        ))}
      </div>
    </div>
  )
}
