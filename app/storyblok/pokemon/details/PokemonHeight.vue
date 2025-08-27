<script lang="ts" setup>
import type { PokemonCardBlok } from "~/types/pokemon/PokemonCardBlok";
import type { UsePokemonData } from "~/types/pokemon/UsePokemonData";
import { usePokemon } from "~/composables/usePokemon";

const { blok }  = defineProps<PokemonCardBlok>();
const pokemonData: UsePokemonData = usePokemon();
</script>

<template>
  <div v-if="!blok.hidden" class="flex flex-col pokemon-height">
    <b class="font-bold">Height</b>
    <span class="text-gray-500">{{ pokemonData?.pokemonHeight }}</span>
  </div>
</template>
