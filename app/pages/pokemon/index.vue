<script setup>
const route = useRoute();
const id = route.params.id || '1';
const pokemonName = id;

const {story, error: storyError} = await useAsyncStoryblok(`pokemon`, {
  api: {
    version: 'draft', // or 'draft' for preview
  },
})
const {data: pokemonData, pending, error} = await useFetch('/api/pokemon', {
  query: {id},
  key: `pokemon-${id}`,
  lazy: true,
})

const pokemonDisplayName = computed(() => {
  if (story.value?.content?.pokemon_name) {
    return story.value.content.pokemon_name
  }
  if (pokemonData.value?.name) {
    return pokemonData.value.name.charAt(0).toUpperCase() + pokemonData.value.name.slice(1)
  }
  return pokemonName.charAt(0).toUpperCase() + pokemonName.slice(1)
})

// Provide Pokemon data to child components (your existing provide/inject pattern)
provide('pokemonData', pokemonData)
provide('pokemonLoading', pending)
provide('pokemonError', error)

// Provide additional Storyblok context if needed
provide('storyblokStory', story)

</script>

<template>
  <div class="pokemon-details">
    <!-- Loading State -->
    <div v-if="pending" class="loading-container">
      <div class="loading">Loading {{ pokemonName }}...</div>
    </div>

    <!-- Error State -->
    <div v-else-if="error || storyError" class="error-container">
      <h2>Pokemon Not Found</h2>
      <p>We couldn't find information for "{{ pokemonName }}"</p>
      <NuxtLink class="back-link" to="/">← Back to Pokédex</NuxtLink>
    </div>

    <!-- Success State -->
    <div v-else-if="story && pokemonData" class="pokemon-content">
      <!-- Top Section -->
      <section class="poke-details-top w-75 m-auto">
        <StoryblokComponent
            v-for="blok in story.content?.sections"
            :key="blok._uid"
            :blok="blok"
            v-if="blok?._uid === 'pokemonTopSection'"
        />
      </section>
    </div>
  </div>


</template>