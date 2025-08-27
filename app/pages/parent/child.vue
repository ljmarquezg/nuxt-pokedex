<script setup lang="ts">
const props = defineProps({
  foobar: {
    type: String,
    required: false,
    default: '',
  },
})
definePageMeta({
  key: route => route.fullPath,
})

console.log(props.foobar)
</script>

<template>
  <div>
    <h1>This is the child: {{ foobar }}</h1>
  </div>
</template>
