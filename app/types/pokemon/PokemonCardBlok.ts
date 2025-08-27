import type { PokemonData } from "~/types/pokemonData";

export interface PokemonCardBlok {
  blok?: {
    hidden?: boolean
  },
  imageType?: string,
  index?: number,
  pokemon?: PokemonData | null,
}