<script lang="ts" setup>
import type { PokemonCardBlok } from "~/types/pokemon/PokemonCardBlok";
import type { UsePokemonData } from "~/types/pokemon/UsePokemonData";
import { usePokemon } from "~/composables/usePokemon";
import type { PokemonTypes } from "~/types/pokemonData";

const { blok } = defineProps<PokemonCardBlok>();
const pokemonData: UsePokemonData = usePokemon();
const getImage = (pokemonType: PokemonTypes) => {
  return pokemonType?.type?.name?.toLowerCase()
};

</script>

<template>
  <ul v-if="!blok.hidden" class="pokemon-types">
    <li
        v-for="pokemonType in pokemonData?.pokemonTypes?.value"
        :class="`pokemon-type flex items-center mr-2 bg-${pokemonType?.type?.name}`"
    >
      <span>
        <img
            :alt="getImage(pokemonType)"
            :src="`/icons/${getImage(pokemonType)}.png`"
            class="h-10 w-10"
        >
      </span>
      <span>{{ pokemonData?.pokemonTypes?.value?.[0]?.type?.name }}</span>
    </li>
  </ul>
</template>
