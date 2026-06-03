import { PokemonDetailView } from '@/features/pokemons/components/PokemonDetailView'

export default async function PokemonDetailPage(
  props: PageProps<'/pokemons/[id]'>,
) {
  const { id } = await props.params

  return <PokemonDetailView id={id} />
}
