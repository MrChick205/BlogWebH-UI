<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { getPost } from "@/services/post.service";
import { createComment } from "@/services/comment.service";
import PostMedia from "@/components/PostMedia.vue";
import PostReaction from "@/components/PostReaction.vue";
import { MessageCircle } from "lucide-vue-next";

const route = useRoute();
const post = ref<any>(null);
const comment = ref("");

const loadPost = async () => {
  const res = await getPost(Number(route.params.id));
  post.value = res.data.data;
};

onMounted(loadPost);

const handleComment = async () => {
  if (!comment.value) return;
  await createComment(post.value.id, comment.value);
  comment.value = "";
  await loadPost();
};
</script>

<template>
  <div v-if="post" class="detail">
    <div class="card">
      <div class="header">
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
        <PostReaction :post="post" :reload="loadPost" />
        <div><MessageCircle :size="16"/> {{ post.comments_count }}</div>
      </div>

    </div>
    <div class="comment-box">
      <input v-model="comment" placeholder="Write a comment..." />
      <button @click="handleComment">Send</button>
    </div>
    <div v-if="post.comments?.length" class="comments">
      <div v-for="c in post.comments" :key="c.id" class="comment">

        <div class="avatar small"></div>

        <div class="comment-content">
          <div class="c-name">
            {{ c.user?.name}}
          </div>
          <div class="c-text">{{ c.content }}</div>
        </div>

      </div>
    </div>

  </div>
</template>

<style scoped>
.detail {
  max-width: 600px;
  margin: auto;
  padding: 20px;
  color: white;
}

.card {
  background: #18181b;
  border-radius: 14px;
  padding: 14px;
  margin-bottom: 20px;
}

.header {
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

.avatar.small {
  width: 30px;
  height: 30px;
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
}

.stats {
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
}

.comment-box {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.comment-box input {
  flex: 1;
  padding: 8px;
  border-radius: 8px;
  border: none;
}

.comment-box button {
  background: #3b82f6;
  border: none;
  padding: 8px 12px;
  border-radius: 8px;
  color: white;
  cursor: pointer;
}

.comments {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.comment {
  display: flex;
  gap: 10px;
}

.comment-content {
  background: #27272a;
  padding: 8px 12px;
  border-radius: 10px;
}

.c-name {
  font-weight: 600;
  font-size: 13px;
}

.c-text {
  font-size: 14px;
}
</style>