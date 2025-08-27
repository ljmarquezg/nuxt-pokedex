<script setup>
defineProps({blok: Object});
</script>

<template>
  <div class="grid grid-cols-2 gap-y-2">
    Pokemon Details
    <p>{{ blok?.pokemonDetailsTop?.length }}</p>
    <template v-if="blok?.pokemonDetailsTop?.length">
      <div class="pokemonDetailsTop">
        <StoryblokComponent
            v-for="topContent in blok?.pokemonDetailsTop"
            :blok="topContent?.component"
        />
      </div>
    </template>
  </div>
</template>