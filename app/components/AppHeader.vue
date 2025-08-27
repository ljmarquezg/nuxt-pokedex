<template>
  <header class="border-b-2">
    <div class="container mx-auto  py-6 flex justify-between align-center">
      <div class="flex justify-start">
        <NuxtImg
          alt="logo"
          src="https://img.freepik.com/vector-gratis/diseno-logotipo-degradado-colorido-letra_474888-2309.jpg"
          class="w-12 h-12"
        />
      </div>
      <div class="flex justify-end">
        <NuxtLink
          to="/"
          class="mx-2"
        >
          Home
        </NuxtLink>
        <NuxtLink
          :to="{ name: 'posts' }"
          class="mx-2"
        >
          Posts
        </NuxtLink>
        <NuxtLink
          :to="{ name: 'tasks' }"
          class="mx-2"
        >
          Tasks
        </NuxtLink>
        <NuxtLink
          :to="{ name: 'pokedex' }"
          class="mx-2"
        >
          Pokedex
        </NuxtLinK>

        <NuxtLink
          :to="{ name: 'about' }"
          class="mx-2"
        >
          About
        </NuxtLinK>
      </div>
    </div>
  </header>
</template>
