<script lang="ts" setup>
import type { PokemonCardBlok } from "~/types/pokemon/PokemonCardBlok";

const { pokemon, index } = defineProps<PokemonCardBlok>();

const pokemonName = pokemon?.name;
const getImage = computed(() => {
  const actual = Number(index) + 1;
  return `https://unpkg.com/pokeapi-sprites@2.0.2/sprites/pokemon/other/dream-world/${actual}.svg`
})
</script>

<template>
  <NuxtLink
      :to="`/pokemon/${pokemonName}`"
      class="bg-white shadow rounded-xl p-4 flex flex-col items-center hover:bg-gray-200 focus:outline-none"
  >
    <img
        :alt="pokemonName"
        :src="getImage"
        class="w-20 h-20 mb-2"
    />
    <p class="capitalize font-semibold">{{ pokemonName }}</p>

    <span class="text-blue-500 hover:underline">
      Ver detalles
    </span>
  </NuxtLink>
</template>