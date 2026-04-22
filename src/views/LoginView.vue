<script setup lang="ts">
import { ref } from "vue";
import { useAuthStore } from "@/stores/auth.store";
import { useRouter } from "vue-router";

const auth = useAuthStore();
const router = useRouter();

const email = ref("");
const password = ref("");
const error = ref("");

const handleLogin = async () => {
  error.value = "";

  try {
    await auth.login({
      email: email.value,
      password: password.value,
    });

    router.push("/");
  } catch (err: any) {
    error.value = err?.response?.data?.message || "Login failed";
  }
};
</script>

<template>
  <div>
    <h1>Login</h1>

    <input v-model="email" placeholder="Email" />
    <input v-model="password" type="password" placeholder="Password" />

    <button @click="handleLogin">Login</button>

    <p v-if="error" style="color:red">{{ error }}</p>
  </div>
</template>