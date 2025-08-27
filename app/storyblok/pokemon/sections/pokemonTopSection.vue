<script setup>
defineProps({blok: Object});
</script>

<template>
  <template v-if="blok">
    <div class="pokemonDetailsTop grid grid-col">
      <StoryblokComponent
          v-for="topContent in blok?.content"
          :blok="topContent"
      />
    </div>
  </template>
</template>