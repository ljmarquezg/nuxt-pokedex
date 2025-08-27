<script lang="js" setup>
defineProps({ blok: Object })
</script>

<template>
  <div v-editable="blok">
    <div class="bg-red-500 text-white p-6 rounded-xl w-full  overflow-hidden">
      <div class="px-12 py-6">
        <h1 class="text-xl">{{ blok?.name }}</h1>
      </div>
    </div>

    <div class="max-w-sm mx-auto bg-white rounded-2xl shadow-md overflow-hidden border border-gray-200">
      <img
        src="https://via.placeholder.com/400x200"
        alt="Card Image"
        class="w-full h-48 object-cover"
      >

      <div class="p-6">
        <h2 class="text-xl font-semibold mb-2">Card Title</h2>
        <p class="text-gray-600 mb-4">This is a card description with supporting content.</p>
        <button class="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md transition">
          Action
        </button>
      </div>
    </div>

  </div>
</template>