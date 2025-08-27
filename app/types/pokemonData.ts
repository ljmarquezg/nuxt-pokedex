import type { Evolution } from "~/types/pokemon/evolution";

export interface PokemonTypes {
  slot: number;
  type: {
    name: string;
    url: string;
  }
}

export interface PokemonData {
  abilities?: Array<string[]>,
  height?: string,
  id: string,
  name?: string,
  sprites: {
    back_default: string,
    front_default: string,
    other: {
      'official-artwork': {
        back_default: string,
        front_default: string,
      }
    },
    types: Array<string>,
  },
  stats?: Array<string>,
  types?: Array<PokemonTypes>,
  weight?: string,
  evolution_data: Evolution | null
}