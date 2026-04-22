<script setup lang="ts">
import AppHeader from "@/components/AppHeader.vue";
</script>

<template>
  <div>
    <AppHeader />

    <main class="container">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.container {
  padding: 20px;
}
</style>