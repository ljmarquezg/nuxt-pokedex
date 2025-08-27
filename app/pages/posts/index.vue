<script setup>
import { NuxtLink } from '#components'

/* const posts = ref([]);
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        posts.value = await response.json();
        console.log(posts.value); */

const { data: posts } = useFetch('https://jsonplaceholder.typicode.com/posts')
</script>

<template>
  <div>
    <h1 class="text-3xl font-bold mb-10 mt-5">
      Posts Page
    </h1>
    <section class="grid grid-cols-3 gap-3">
      <div
        v-for="{ title, id } in posts"
        :key="id"
      >
        <NuxtLink
          :to="'/posts/' + id"
          class="block rounded-md border border-gray-300 p-4 shadow-sm sm:p-6 h-48 mb-4"
        >
          <div class="sm:flex sm:justify-between sm:gap-4 lg:gap-6">
            <div class="sm:order-last sm:shrink-0">
              <img
                alt=""
                src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1180&q=80"
                class="size-16 rounded-full object-cover sm:size-[72px]"
              >
            </div>

            <div class="mt-4 sm:mt-0">
              <h3 class="text-lg font-medium text-pretty text-gray-900">
                {{ title }}
              </h3>

              <p class="mt-1 text-sm text-gray-700">
                By <span class="bold">{{ id }}</span>
              </p>

              <p class="mt-4 line-clamp-2 text-sm text-pretty text-gray-700">
                {{ body }}
              </p>
            </div>
          </div>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
