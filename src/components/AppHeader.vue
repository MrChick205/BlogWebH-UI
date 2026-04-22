<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'

const auth = useAuthStore()

const logout = () => {
  auth.logout()
}
</script>

<template>
  <header class="header">
    <h2>Blog App</h2>

    <nav>
      <RouterLink to="/">Home</RouterLink>

      <RouterLink v-if="auth.token" to="/profile">Profile</RouterLink>
      <RouterLink v-if="auth.token" to="/posts/create">Create Post</RouterLink>

      <RouterLink v-if="!auth.token" to="/login">Login</RouterLink>
      <RouterLink v-if="!auth.token" to="/register">Register</RouterLink>

      <button v-if="auth.token" @click="logout">Logout</button>
    </nav>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  padding: 16px;
  border-bottom: 1px solid #ddd;
}

nav {
  display: flex;
  gap: 12px;
  align-items: center;
}

button {
  cursor: pointer;
}

button:hover {
  color: #3b82f6;
}
</style>
