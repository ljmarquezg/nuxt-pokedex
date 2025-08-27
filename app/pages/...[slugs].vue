<script lang="ts" script>

const { slug } = useRoute().params;
const story = await useAsyncStoryblok(
  slug && slug.length > 0 ? slug.join('/') : 'home', { version: 'draft' }
)
</script>
<template>
  <div>
    Slug:
    <p>{{ $route.params.slug }}</p>
    <StoryblokComponent
      v-if="story"
      :blok="story.content"
    />
  </div>
</template>
