import { capitalizeFirst } from '../toolkits'
import type { PokemonDetail } from '../types'

interface PokemonAboutProps {
  pokemon: PokemonDetail
}

export function PokemonAbout({ pokemon }: PokemonAboutProps) {
  const heightM = pokemon.height ? (pokemon.height / 10).toFixed(1) : '—'
  const weightKg = pokemon.weight ? (pokemon.weight / 10).toFixed(1) : '—'
  const abilities = pokemon.abilities
    .filter((a) => !a.is_hidden)
    .map((a) => capitalizeFirst(a.ability.name.replace('-', ' ')))
  const hiddenAbility = pokemon.abilities.find((a) => a.is_hidden)

  return (
    <div className="grid grid-cols-2 gap-3">
      {/* Height */}
      <div className="rounded-base border-2 border-border bg-secondary-background p-4 shadow-shadow">
        <p className="text-[10px] font-heading text-foreground/50 uppercase tracking-wider">
          Height
        </p>
        <p className="mt-1 text-lg font-heading text-foreground">{heightM} m</p>
      </div>

      {/* Weight */}
      <div className="rounded-base border-2 border-border bg-secondary-background p-4 shadow-shadow">
        <p className="text-[10px] font-heading text-foreground/50 uppercase tracking-wider">
          Weight
        </p>
        <p className="mt-1 text-lg font-heading text-foreground">
          {weightKg} kg
        </p>
      </div>

      {/* Abilities */}
      <div className="col-span-2 rounded-base border-2 border-border bg-secondary-background p-4 shadow-shadow">
        <p className="text-[10px] font-heading text-foreground/50 uppercase tracking-wider">
          Abilities
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {abilities.map((ability) => (
            <span
              key={ability}
              className="rounded-base border-2 border-border bg-main px-2.5 py-1 text-xs font-heading text-main-foreground"
            >
              {ability}
            </span>
          ))}
          {hiddenAbility && (
            <span className="rounded-base border-2 border-border bg-background px-2.5 py-1 text-xs font-base text-foreground/70">
              {capitalizeFirst(hiddenAbility.ability.name.replace('-', ' '))}{' '}
              <span className="text-[10px] text-foreground/40">(Hidden)</span>
            </span>
          )}
        </div>
      </div>

      {/* Base Experience */}
      <div className="rounded-base border-2 border-border bg-secondary-background p-4 shadow-shadow">
        <p className="text-[10px] font-heading text-foreground/50 uppercase tracking-wider">
          Base Exp
        </p>
        <p className="mt-1 text-lg font-heading text-foreground">
          {pokemon.base_experience ?? '—'}
        </p>
      </div>

      {/* Species */}
      <div className="rounded-base border-2 border-border bg-secondary-background p-4 shadow-shadow">
        <p className="text-[10px] font-heading text-foreground/50 uppercase tracking-wider">
          Species
        </p>
        <p className="mt-1 text-lg font-heading text-foreground">
          {capitalizeFirst(pokemon.species?.name ?? '—')}
        </p>
      </div>
    </div>
  )
}
