<script lang="ts" setup>
import type { TeaserBlok } from '~/types/teaser';


defineProps<{ blok: TeaserBlok }>()
</script>

<template>
  <div v-editable="blok" class="py-16 text-5xl font-bold text-center">
    {{ blok?.headline }}
  </div>
</template>