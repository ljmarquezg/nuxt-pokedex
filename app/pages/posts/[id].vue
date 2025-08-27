<script setup lang="ts">
const route = useRoute()
const id = route.params.id
const { data: post } = useFetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
</script>

<template>
  <div>
    <h1 class="text-3xl font-bold">
      {{ post.title }}
    </h1>
    <p>{{ post.body }}</p>
  </div>
</template>
