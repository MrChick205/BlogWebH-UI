<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { getPost, updatePost } from "@/services/post.service";

const route = useRoute();
const router = useRouter();

const content = ref("");

onMounted(async () => {
  const res = await getPost(Number(route.params.id));
  content.value = res.data.data.content;
});

const submit = async () => {
  const formData = new FormData();
  formData.append("content", content.value);

  await updatePost(Number(route.params.id), formData);

  router.push(`/posts/${route.params.id}`);
};
</script>

<template>
  <div>
    <textarea v-model="content"></textarea>
    <button @click="submit">Update</button>
  </div>
</template>