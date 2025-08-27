<script setup lang="ts">
const route = useRoute()
const category = route.params.categorySlug
const categoryId = route.params.id

const message = computed(() => `I'm on the category ${category}, and the category: ${categoryId}`)
</script>

<template>
  <div>
    <p>This is the category slug: {{ $route.params.categorySlug }}</p>
    <p>This is the category id: {{ $route.params.id }}</p>
    <p>{{ message }}</p>
  </div>
</template>
