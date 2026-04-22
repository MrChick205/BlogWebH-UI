<script setup lang="ts">
import PostMedia from "./PostMedia.vue";
import PostReaction from "./PostReaction.vue";
import { MessageCircle } from "lucide-vue-next";

defineProps<{
  post: any;
  reload: () => Promise<void>;
}>();
</script>

<template>
  <div class="card">

    <div class="card-header">
      <div class="avatar"></div>
      <div>
        <div class="name">{{ post.user.name }}</div>
        <div class="time">
          {{ new Date(post.created_at).toLocaleString() }}
        </div>
      </div>
    </div>

    <div class="content">{{ post.content }}</div>

    <PostMedia :media="post.media" />

    <div class="stats">
      <PostReaction :post="post" :reload="reload" />

      <div class="comments">
        <MessageCircle :size="16" />
        {{ post.comments_count }}
      </div>
    </div>

    <router-link :to="`/posts/${post.id}`" class="detail">
      View detail
    </router-link>

  </div>
</template>

<style scoped>
.card {
  background: #18181b;
  color: white;
  border-radius: 14px;
  padding: 14px;
  margin-bottom: 20px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.4);
}

.card-header {
  display: flex;
  gap: 10px;
  align-items: center;
}

.avatar {
  width: 40px;
  height: 40px;
  background: #333;
  border-radius: 50%;
}

.name {
  font-weight: 600;
}

.time {
  font-size: 12px;
  color: #aaa;
}

.content {
  margin: 10px 0;
  font-size: 14px;
}

.stats {
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
  font-size: 14px;
}

.comments {
  display: flex;
  align-items: center;
  gap: 5px;
}

.detail {
  display: inline-block;
  margin-top: 10px;
  color: #3b82f6;
  font-size: 13px;
  text-decoration: none;
}

.detail:hover {
  text-decoration: underline;
}
</style>