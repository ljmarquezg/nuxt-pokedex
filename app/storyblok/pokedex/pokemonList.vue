<script lang="ts" setup>
import type { GridBlok } from '~/types/grid'

defineProps<{ blok: GridBlok }>()
const { data: response, error } = await useFetch('/api/pokemons', {
  lazy: true,
});

const pokemons = computed(() => response.value?.results || []);

</script>

<template>
  The pokemon list
  <div
      v-editable="blok"
      class="grid grid-cols-2 md:grid-cols-4 gap-4"
  >
    <template v-for="pokemon in pokemons">
      <StoryblokComponent
          v-for="(childBlok, i) in blok.pokemon"
          :key="childBlok._uid"
          :blok="childBlok"
          :index="i"
          image-type="PokeAPI"
          :pokemon="pokemon"
      />
    </template>
  </div>
</template>
