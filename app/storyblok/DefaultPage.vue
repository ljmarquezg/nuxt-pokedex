<script  setup>
defineProps({ blok: Object })
</script>

<template>
  CHAPAPOTE 
  <div
    v-if="blok"
    v-editable="blok"
    class="container mx-auto grid grid-cols-3 gap-12"
  >
  asdasasda
    <StoryblokComponent
      v-for="blok in blok.body"
      :key="blok._uid"
      :blok="blok"
    />
  </div>
</template>