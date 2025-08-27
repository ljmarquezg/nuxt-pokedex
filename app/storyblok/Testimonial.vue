<script lang="ts" setup>
defineProps<{
  blok: {
    name: String,
    comment: String,
    videoLink: any,
    videoName: String
  }
}>()
</script>

<template>
  <div class="p-8 rounded bg-background" v-editable="blok">
    <p class="text-lg font-medium text-highlight">{{ blok.comment }}</p>
    <p class="font-medium">{{ blok.name }}</p>

    <NuxtLink
      :to="blok.videoLink"
      target="_blank"
      class="flex items-center mt-4 hover:underline"
    >
      {{blok.videoName}}
    </NuxtLink>
  </div>
</template>