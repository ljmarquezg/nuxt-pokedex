import type {Blok} from "~/types/page";

export interface PokemonBlok extends Blok {
  pageTitle?: string;
  sort?: string;
  limit?: number
}