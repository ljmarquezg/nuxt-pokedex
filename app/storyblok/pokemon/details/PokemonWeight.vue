<script lang="ts" setup>
import type { PokemonCardBlok } from "~/types/pokemon/PokemonCardBlok";
import type { UsePokemonData } from "~/types/pokemon/UsePokemonData";
import { usePokemon } from "~/composables/usePokemon";

const { blok }  = defineProps<PokemonCardBlok>();
const pokemonData: UsePokemonData = usePokemon();

</script>

<template>
  <div v-if="!blok.hidden" class="pokemon-weight flex flex-col">
    <b class="font-bold">Weight</b>
    <span class="text-gray-500">{{ pokemonData?.pokemonWeight }}</span>
  </div>
</template>
