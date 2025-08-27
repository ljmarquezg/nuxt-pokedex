// composables/usePokemon.js
import type { PokemonData } from "~/types/pokemonData";
import type { UsePokemonData } from "~/types/pokemon/UsePokemonData";

export const usePokemon: () => UsePokemonData = (): UsePokemonData => {
  // Try to inject Pokemon data
  const pokemonData = inject<Ref<PokemonData>>('pokemonData')
  const pokemonLoading = inject('pokemonLoading', ref(false))
  const pokemonError = inject('pokemonError', ref(null))

  // Provide helpful computed properties
  const pokemon: ComputedRef<PokemonData | undefined> = computed(() => pokemonData?.value)

  const pokemonName: ComputedRef<string> = computed(() => pokemon.value?.name || '')

  const pokemonId: ComputedRef<string | undefined> = computed(() =>
    pokemon.value?.id
  )

  const pokemonImage: ComputedRef<string | undefined> = computed(() => {
    const actualIndex = Number(pokemonId?.value);
    return `https://unpkg.com/pokeapi-sprites@2.0.2/sprites/pokemon/other/dream-world/${actualIndex}.svg`;
  });

  const pokemonHeight: ComputedRef<string> = computed(() => {
    const height = Number(pokemon?.value?.height ?? 0);
    return (height / 10).toFixed(1)
  });

  const pokemonWeight: ComputedRef<string> = computed(() => {
    const weight = Number(pokemon?.value?.weight ?? 0);
    return (weight / 10).toFixed(1)
  })

  const pokemonAbilities: ComputedRef<PokemonData['abilities']> = computed(() => pokemon.value?.abilities || [])

  const pokemonStats: ComputedRef<PokemonData['stats']> = computed(() => pokemon.value?.stats || [])

  const pokemonTypes: ComputedRef<PokemonData['types']> = computed(() => pokemon.value?.types || [])

  // Utility functions
  const formatStatName = (name: string) => {
    const nameMap: Record<string, string> = {
      'hp': 'HP',
      'attack': 'Attack',
      'defense': 'Defense',
      'special-attack': 'Sp. Attack',
      'special-defense': 'Sp. Defense',
      'speed': 'Speed'
    }
    return nameMap[name] || name
  }

  const getTypeColor = (typeName: string) => {
    const typeColors: Record<string, string> = {
      bug: '#92BC2C',
      dark: '#595761',
      dragon: '#0C69C8',
      electric: '#EDD53E',
      fairy: '#EC8CE5',
      fighting: '#CE4265',
      fire: '#FB9B51',
      flying: '#90A7DA',
      ghost: '#516AAC',
      grass: '#5FBC51',
      ground: '#DC7545',
      ice: '#70CCBD',
      normal: '#9298A4',
      poison: '#A864C7',
      psychic: '#F66F71',
      rock: '#C5B489',
      steel: '#52869D',
      water: '#4A90DD'
    }
    return typeColors[typeName] || '#68A090'
  }

  return {
    pokemon,
    pokemonData,
    pokemonLoading,
    pokemonError,
    pokemonName,
    pokemonImage,
    pokemonId,
    pokemonHeight,
    pokemonWeight,
    pokemonAbilities,
    pokemonStats,
    pokemonTypes,
    formatStatName,
    getTypeColor
  }
}