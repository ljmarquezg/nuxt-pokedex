<script setup>
const route = useRoute();
const name = route?.params?.name;
const {story} = await useAsyncStoryblok('pokedex', {
  api: {
    version: 'draft', // or 'draft' for preview
  },
})
const {data: pokemon} = await useFetch('/api/pokemon', {
  params: {name},
  lazy: true,
})
</script>

<template>
  <StoryblokComponent
      v-if="story?.content"
      :key="pokemon?.id"
      :blok="story?.content?.body"
  />
</template>