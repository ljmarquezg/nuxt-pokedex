<script lang="ts" setup>
import type { PokemonCardBlok } from "~/types/pokemon/PokemonCardBlok";
import type { UsePokemonData } from "~/types/pokemon/UsePokemonData";
import { usePokemon } from "~/composables/usePokemon";

const { blok, pokemon } = defineProps<PokemonCardBlok>()

const pokemonData: UsePokemonData = pokemon || usePokemon();
const loading = inject('pokemonLoading')
const error = inject('pokemonError')
</script>

<template>
  <img
      v-if="!blok?.hidden"
      :alt="pokemonData?.pokemonName?.value || `pokemon-${index}`"
      :src="pokemonData?.pokemonImage?.value"
      class="pokemon-image w-20 h-20 mb-4 mx-auto"
  />
</template>