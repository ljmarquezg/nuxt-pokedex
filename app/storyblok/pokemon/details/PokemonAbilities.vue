<script lang="ts" setup>
import { usePokemon } from "~/composables/usePokemon";
import type { UsePokemonData } from "~/types/pokemon/UsePokemonData";

const pokemonData: UsePokemonData = usePokemon();
</script>

<template>
  <div class="flex flex-wrap pokemon-abilities">
    Pokemon Abilities:
    {{ pokemonData.pokemonAbilities }}
  </div>
</template>

<style scoped>

</style>