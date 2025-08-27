<script lang="ts" setup>
import type { PokemonCardBlok } from "~/types/pokemon/PokemonCardBlok";

const { blok, index = 0, pokemon } = defineProps<PokemonCardBlok>()
</script>

<template>
  <div v-if="pokemon && !blok?.hidden" class="bg-white shadow rounded-xl p-4 flex flex-col items-center space-y-2">
    <StoryblokComponent
        v-for="(child, index) in blok.pokemon"
        :key="child._uid"
        :blok="child"
        :index="index"
        :pokemon="pokemon"
    />
  </div>
</template>