export function getPokemonId(url: string): number {
  const parts = url.replace(/\/$/, '').split('/')
  return Number(parts[parts.length - 1])
}

export function getPokemonImageUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
}

export function formatPokemonId(id: number): string {
  return `#${String(id).padStart(3, '0')}`
}

export function capitalizeFirst(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

const TYPE_COLORS: Record<string, string> = {
  normal: '#A8A77A',
  fire: '#EE8130',
  water: '#6390F0',
  electric: '#F7D02C',
  grass: '#7AC74C',
  ice: '#96D9D6',
  fighting: '#C22E28',
  poison: '#A33EA1',
  ground: '#E2BF65',
  flying: '#A98FF3',
  psychic: '#F95587',
  bug: '#A6B91A',
  rock: '#B6A136',
  ghost: '#735797',
  dragon: '#6F35FC',
  dark: '#705746',
  steel: '#B7B7CE',
  fairy: '#D685AD',
}

export function getTypeColor(type: string): string {
  return TYPE_COLORS[type.toLowerCase()] ?? '#A8A77A'
}

const STAT_COLORS: Record<string, string> = {
  hp: '#FF5959',
  attack: '#F5AC78',
  defense: '#FAE078',
  'special-attack': '#9DB7F5',
  'special-defense': '#A7DB8D',
  speed: '#FA92B2',
}

export function getStatColor(stat: string): string {
  return STAT_COLORS[stat.toLowerCase()] ?? '#A8A77A'
}

const STAT_LABELS: Record<string, string> = {
  hp: 'HP',
  attack: 'ATK',
  defense: 'DEF',
  'special-attack': 'SP.ATK',
  'special-defense': 'SP.DEF',
  speed: 'SPD',
}

export function getStatLabel(stat: string): string {
  return STAT_LABELS[stat.toLowerCase()] ?? stat.toUpperCase()
}

const TYPE_BG_COLORS: Record<string, string> = {
  normal: 'bg-[#A8A77A]',
  fire: 'bg-[#EE8130]',
  water: 'bg-[#6390F0]',
  electric: 'bg-[#F7D02C]',
  grass: 'bg-[#7AC74C]',
  ice: 'bg-[#96D9D6]',
  fighting: 'bg-[#C22E28]',
  poison: 'bg-[#A33EA1]',
  ground: 'bg-[#E2BF65]',
  flying: 'bg-[#A98FF3]',
  psychic: 'bg-[#F95587]',
  bug: 'bg-[#A6B91A]',
  rock: 'bg-[#B6A136]',
  ghost: 'bg-[#735797]',
  dragon: 'bg-[#6F35FC]',
  dark: 'bg-[#705746]',
  steel: 'bg-[#B7B7CE]',
  fairy: 'bg-[#D685AD]',
}

export function getTypeBgClass(type: string): string {
  return TYPE_BG_COLORS[type.toLowerCase()] ?? 'bg-[#A8A77A]'
}

/** Light tinted background for card hero areas */
const TYPE_LIGHT_BG: Record<string, string> = {
  normal: 'bg-[#C6C6A7]',
  fire: 'bg-[#F5AC78]',
  water: 'bg-[#9DB7F5]',
  electric: 'bg-[#FAE078]',
  grass: 'bg-[#A7DB8D]',
  ice: 'bg-[#BCE6E6]',
  fighting: 'bg-[#D67873]',
  poison: 'bg-[#C183C1]',
  ground: 'bg-[#EBD69D]',
  flying: 'bg-[#C6B7F5]',
  psychic: 'bg-[#FA92B2]',
  bug: 'bg-[#C6D16E]',
  rock: 'bg-[#D1C17D]',
  ghost: 'bg-[#A292BC]',
  dragon: 'bg-[#A27DFA]',
  dark: 'bg-[#A29288]',
  steel: 'bg-[#D1D1E0]',
  fairy: 'bg-[#F4BDC9]',
}

export function getTypeLightBgClass(type: string): string {
  return TYPE_LIGHT_BG[type.toLowerCase()] ?? 'bg-[#C6C6A7]'
}
