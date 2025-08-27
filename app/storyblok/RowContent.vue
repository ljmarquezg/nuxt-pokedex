<script lang="ts" setup>
import type { Blok } from "~/types/page";

defineProps<{ blok: Blok }>();
</script>

<template>
  <div class="row" v-editable="blok">
    <StoryblokComponent
        :key="blok?._uid"
        :blok="items"
        v-for="items in blok?.items"
    />
  </div>
</template>

<style scoped>

</style>