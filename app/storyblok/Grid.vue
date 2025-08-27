<script lang="ts" setup>
import type { GridBlok } from '~/types/grid';

defineProps<{ blok: GridBlok }>();
</script>

<template>
  <div
    v-editable="blok"
    class="container mx-auto grid grid-cols-3 gap-12"
  >
    <StoryblokComponent
      v-for="blok in blok?.columns"
      :key="blok?._uid"
      :blok="blok"
    />
  </div>
</template>