<script lang="ts" setup>
import type { PokemonBlok } from "~/types/pekemonBlok";
import AppPokemon from "~/components/pokemon/AppPokemon.vue";

defineProps<{ blok: PokemonBlok }>();

const { data: response, error } = await useFetch('/api/pokemons', {
  lazy: true,
});

const pokemons = computed(() => response.value?.results || []);
const sortOptions = [
  { name: 'Type', value: 'type' },
  { name: 'Level', value: 'level' }
]
</script>
<template>
  <div
      v-if="blok"
      v-editable="blok"
  >
    <div class="flex justify-between">
      <h1 class="text-3xl font-bold mb-6">{{ blok?.pageTitle }}</h1>
      <div class="flex">
        <select name="sort">
          <option
              v-for="option in sortOptions"
              :selected="blok?.sort === option.value"
              :value="option?.value"
          >
            {{ option.name }}
          </option>
        </select>
      </div>
    </div>

    <AppAlert
        :message="error"
        type="error"
    />

    <div
        v-if="pokemons"
        class="grid grid-cols-2 md:grid-cols-4 gap-4"
    >
      <AppPokemon
          v-for="(pokemon, index) in pokemons"
          :index="index"
          :pokemon="pokemon"
      />
    </div>

    <div v-else>
      <p>Cargando Pokémon...</p>
    </div>
  </div>
</template>