<script lang="ts" setup>
import type { PokemonCardBlok } from "~/types/pokemon/PokemonCardBlok";
import type { PokemonData } from "~/types/pokemonData";
import { prependZeros } from "~/common/completeWithZeros";

const { blok } = defineProps<PokemonCardBlok>()
const pokemonDataRef = inject<Ref<PokemonData>>('pokemonData');
const pokemonIndex = computed(() => prependZeros(Number(pokemonDataRef?.value?.id), 3));
</script>

<template>
  <p v-if="!blok.hidden && pokemonIndex" class="pokemon-index uppercase mb-1 text-gray-500">
    Nº{{ pokemonIndex }}
  </p>
</template>
