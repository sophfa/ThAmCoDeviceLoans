<template>
  <div>
    <NavBar />
    <router-view />
  </div>
</template>

<script setup lang="ts">
import NavBar from "./components/NavBar.vue";
</script>

<style>
body {
  font-family: system-ui, sans-serif;
  background: #f8f9fa;
  margin: 0;
}
</style>
