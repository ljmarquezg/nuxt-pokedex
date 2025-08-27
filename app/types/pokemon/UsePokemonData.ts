import type { PokemonData } from "~/types/pokemonData";

export interface UsePokemonData {
  pokemon: ComputedRef<PokemonData | undefined>
  pokemonData: Ref<PokemonData> | undefined
  pokemonLoading: Ref<boolean>
  pokemonError: Ref<unknown>
  pokemonName: ComputedRef<string>
  pokemonImage: ComputedRef<string | undefined>
  pokemonId: ComputedRef<string | undefined>
  pokemonHeight: ComputedRef<string | undefined>
  pokemonWeight: ComputedRef<string | undefined>
  pokemonAbilities: ComputedRef<PokemonData['abilities']>
  pokemonStats: ComputedRef<PokemonData['stats']>
  pokemonTypes: ComputedRef<PokemonData['types']>
  formatStatName: (name: string) => string
  getTypeColor: (typeName: string) => string
}