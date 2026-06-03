import { Progress } from '@/features/common'
import { getStatColor, getStatLabel } from '../toolkits'
import type { PokemonDetail } from '../types'

interface PokemonStatsProps {
  pokemon: PokemonDetail
}

const MAX_STAT = 255

export function PokemonStats({ pokemon }: PokemonStatsProps) {
  const total = pokemon.stats.reduce((sum, s) => sum + s.base_stat, 0)

  return (
    <div className="rounded-base border-2 border-border bg-secondary-background p-4 shadow-shadow">
      <div className="space-y-3">
        {pokemon.stats.map((s) => {
          const color = getStatColor(s.stat.name)
          const label = getStatLabel(s.stat.name)

          return (
            <div key={s.stat.name} className="flex items-center gap-3">
              <span className="w-14 shrink-0 text-xs font-heading text-foreground">
                {label}
              </span>
              <span className="w-8 shrink-0 text-right text-xs font-base text-foreground">
                {s.base_stat}
              </span>
              <Progress
                value={s.base_stat}
                max={MAX_STAT}
                className="flex-1"
                indicatorClassName={`bg-[${color}]`}
                style={
                  {
                    '--stat-color': color,
                  } as React.CSSProperties
                }
              />
            </div>
          )
        })}
      </div>

      <div className="mt-4 flex items-center justify-between border-t-2 border-border pt-3">
        <span className="text-xs font-heading text-foreground">TOTAL</span>
        <span className="text-lg font-heading text-foreground">{total}</span>
      </div>
    </div>
  )
}
