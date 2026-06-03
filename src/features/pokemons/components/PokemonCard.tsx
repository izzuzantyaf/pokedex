import Image from 'next/image'
import Link from 'next/link'

import { useSearchParams } from 'next/navigation'

import { Badge } from '@/features/common'
import {
  capitalizeFirst,
  formatPokemonId,
  getPokemonImageUrl,
  getTypeBgClass,
  getTypeLightBgClass,
} from '../toolkits'
import type { PokemonDetail } from '../types'

interface PokemonCardProps {
  pokemon: PokemonDetail
}

export function PokemonCard({ pokemon }: PokemonCardProps) {
  const searchParams = useSearchParams()
  const queryString = searchParams?.toString()
    ? `?${searchParams.toString()}`
    : ''
  const primaryType = pokemon.types[0]?.type.name ?? 'normal'
  const lightBg = getTypeLightBgClass(primaryType)

  return (
    <Link
      href={`/pokemons/${pokemon.id}${queryString}`}
      className="group block"
      id={`pokemon-card-${pokemon.id}`}
    >
      <div className="flex flex-col overflow-hidden rounded-base border-2 border-border bg-secondary-background shadow-shadow transition-all hover:translate-x-boxShadowX hover:translate-y-boxShadowY hover:shadow-none">
        {/* Image area */}
        <div
          className={`relative flex items-center justify-center p-4 ${lightBg}`}
        >
          <span className="absolute top-2 left-2 rounded-base border-2 border-border bg-white/90 px-1.5 py-0.5 text-[10px] font-heading text-black">
            {formatPokemonId(pokemon.id)}
          </span>
          <Image
            src={getPokemonImageUrl(pokemon.id)}
            alt={pokemon.name}
            width={120}
            height={120}
            className="drop-shadow-md transition-transform group-hover:scale-110"
            unoptimized
          />
        </div>

        {/* Info area */}
        <div className="border-t-2 border-border p-3">
          <h3 className="font-heading text-sm tracking-wide text-foreground uppercase">
            {capitalizeFirst(pokemon.name)}
          </h3>
          <div className="mt-2 flex flex-wrap gap-1">
            {pokemon.types.map((t) => (
              <Badge
                key={t.type.name}
                className={`${getTypeBgClass(t.type.name)} text-white text-[10px] px-1.5 py-0`}
              >
                {t.type.name.toUpperCase()}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </Link>
  )
}
