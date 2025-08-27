<script lang="ts" setup>
import type { PageBlok } from '~/types/page';

defineProps<{ blok: PageBlok }>()
</script>

<template>
  <div v-editable="blok">
    <StoryblokComponent
        v-for="content in blok?.body"
        :key="content?._uid"
        :blok="content"
    />
  </div>
</template>