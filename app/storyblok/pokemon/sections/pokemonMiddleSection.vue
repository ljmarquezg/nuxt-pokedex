<script setup>
defineProps({blok: Object});
</script>

<template>
  <template v-if="blok">
    <div class="pokemonDetailsMiddle grid grid-col">
      <StoryblokComponent
          v-for="middleContent in blok?.content"
          :blok="middleContent"
      />
    </div>
  </template>
</template>