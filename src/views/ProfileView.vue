<script setup lang="ts">
import { onMounted, ref } from "vue";
import api from "@/services/api";
import PostCard from "@/components/PostCard.vue";

const posts = ref<any[]>([]);
const loading = ref(false);

const loadPosts = async () => {
  try {
    loading.value = true;
    const res = await api.get("/my-posts");
    posts.value = res.data.data.data;
  } finally {
    loading.value = false;
  }
};

onMounted(loadPosts);
</script>

<template>
  <div class="profile">
    <h1>My Profile</h1>
    <div v-if="loading" class="state">Loading...</div>
    <div v-else-if="!posts.length" class="state">
      No posts yet
    </div>
    <PostCard
      v-for="post in posts"
      :key="post.id"
      :post="post"
      :reload="loadPosts"
    />
  </div>
</template>

<style scoped>
.profile {
  max-width: 600px;
  margin: auto;
  padding: 20px;
}
.state {
  text-align: center;
  padding: 40px;
  color: #888;
}
</style>