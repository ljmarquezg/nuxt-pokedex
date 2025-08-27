<script lang="ts" setup>
import type { PokemonCardBlok } from "~/types/pokemon/PokemonCardBlok";
import type { PokemonData } from "~/types/pokemonData";
import { capitalize } from "~/common/capitalize";

const { blok } = defineProps<PokemonCardBlok>()
const pokemonDataRef = inject<Ref<PokemonData>>('pokemonData');

const displayName = computed(() => {
  return capitalize(pokemonDataRef?.value?.name);
})

</script>

<template>
  <h1 v-if="!blok.hidden && displayName" class="pokemon-name font-bold text-2xl mb-2">
    {{ displayName }}
  </h1>
</template>
