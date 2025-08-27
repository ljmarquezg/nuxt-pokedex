<template>
  <div>
    <h1>I am the parent view</h1>
    <NuxtPage
      :foobar="123"
      :page-key="route => route.fullPath"
    />
  </div>
</template>
