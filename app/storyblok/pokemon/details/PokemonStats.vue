<script lang="ts" setup>
import type { PokemonCardBlok } from "~/types/pokemon/PokemonCardBlok";

const { blok, pokemon }  = defineProps<PokemonCardBlok>()
</script>

<template>
  <div v-if="!blok.hidden" class="pokemon-stats">
    PokemonStats
    {{ pokemon?.stats}}
  </div>
</template>
