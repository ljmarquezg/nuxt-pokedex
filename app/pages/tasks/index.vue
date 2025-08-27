<script setup lang="ts">
const { data: tasks, error, pending } = await useFetch('/api/tasks', {
  lazy: true,
})

const taskList = computed(() => tasks.value || [])
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold mb-4">
      Task List
    </h1>

    <div
      v-if="pending"
      aria-busy="true"
    >
      <AppSpinner />
      <p>Loading tasks...</p>
    </div>

    <div v-else-if="error">
      <p class="text-red-500">
        Failed to load tasks: {{ error.message }}
      </p>
    </div>

    <ul v-else>
      <li
        v-for="task in taskList"
        :key="task.id"
        class="flex items-center gap-2 mb-2"
      >
        <Icon
          :name="task.done ? 'uil:checkmark' : 'uil:times'"
          :class="task.done ? 'text-green-500' : 'text-red-500'"
        />
        <span :class="{ 'line-through text-gray-500': task.done }">
          {{ task.title }}
        </span>
      </li>
    </ul>
  </div>
</template>
