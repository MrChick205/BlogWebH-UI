<script setup lang="ts">
import { ref } from "vue";
import { createPost } from "@/services/post.service";
import { useRouter } from "vue-router";

const router = useRouter();

const content = ref("");
const privacy = ref<"public" | "private">("public");
const files = ref<File[]>([]);
const previews = ref<string[]>([]);
const loading = ref(false);

const handleFileChange = (e: Event) => {
  const target = e.target as HTMLInputElement;
  if (!target.files) return;
  files.value = Array.from(target.files);
  previews.value = files.value.map((file) => URL.createObjectURL(file));
};

const submit = async () => {
  try {
    loading.value = true;
    const formData = new FormData();
    formData.append("content", content.value);
    formData.append("privacy", privacy.value);
    files.value.forEach((file) => {
      formData.append("media[]", file);
    });

    await createPost(formData);
    content.value = "";
    files.value = [];
    previews.value = [];
    router.push("/");
  } catch (err) {
    console.error(err);
    alert("Tạo post thất bại");
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="create-post">
    <h2>Tạo bài viết</h2>

    <textarea
      v-model="content"
      placeholder="Bạn đang nghĩ gì?"
      class="textarea"
    />

    <select v-model="privacy" class="select">
      <option value="public">Public</option>
      <option value="private">Private</option>
    </select>

    <input type="file" multiple @change="handleFileChange" />

    <div v-if="previews.length" class="preview-grid">
      <div v-for="(src, index) in previews" :key="index">
        <img
            v-if="files[index]?.type?.startsWith('image')"
            :src="src"
            />
        <video
          v-else
          :src="src"
          controls
        />
      </div>
    </div>

    <button @click="submit" :disabled="loading">
      {{ loading ? "Đang đăng..." : "Đăng bài" }}
    </button>
  </div>
</template>

<style scoped>
.create-post {
  max-width: 500px;
  margin: auto;
}

.textarea {
  width: 100%;
  min-height: 100px;
  margin-bottom: 10px;
}

.select {
  width: 100%;
  margin-bottom: 10px;
}

.preview-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 5px;
  margin: 10px 0;
}

.preview-grid img,
.preview-grid video {
  width: 100%;
  height: 100px;
  object-fit: cover;
}

button {
  width: 100%;
  padding: 10px;
}
</style>