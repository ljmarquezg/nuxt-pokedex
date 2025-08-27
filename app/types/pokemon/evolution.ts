export interface Trigger {
  name: string
  url: string
}

export interface Species {
  name: string
  url: string
}

export interface Evolution {
  baby_trigger_item: any
  chain: Chain
  id: number
}

export interface EvolutionDetail {
  gender: string
  held_item: string
  item: string
  known_move: string
  known_move_type: string
  location: string
  min_affection: string
  min_beauty: string
  min_happiness: string
  min_level: number
  needs_overworld_rain: boolean
  party_species: string
  party_type: string
  relative_physical_stats: string
  time_of_day: string
  trade_species: string
  trigger: Trigger
  turn_upside_down: boolean
}

export interface EvolvesTo {
  evolution_details: EvolutionDetail[]
  evolves_to: EvolvesTo[]
  is_baby: boolean
  species: Species
}

export interface Chain {
  evolution_details: EvolvesTo[]
  evolves_to: EvolvesTo[]
  is_baby: boolean
  species: Species
}


