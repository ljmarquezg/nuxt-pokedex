<script setup>
const {story} = await useAsyncStoryblok('pokedex', {
  api: {
    version: 'draft', // or 'draft' for preview
  },
})

</script>

<template>
  <div class="p-6">
    <StoryblokComponent
        v-if="story?.content"
        :blok="story?.content"
    />
  </div>
</template>