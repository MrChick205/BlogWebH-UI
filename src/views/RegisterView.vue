<script setup lang="ts">
import { ref } from "vue";
import api from "@/services/api";
import { useRouter } from "vue-router";

const name = ref("");
const email = ref("");
const password = ref("");
const password_confirmation = ref("");

const error = ref("");
const router = useRouter();

const register = async () => {
  error.value = "";

  try {
    const res = await api.post("/auth/register", {
      name: name.value,
      email: email.value,
      password: password.value,
      password_confirmation: password_confirmation.value,
    });
    router.push("/login");

  } catch (err: any) {
    console.log(err.response);

    if (err.response?.data?.errors) {
      error.value = Object.values(err.response.data.errors).flat().join(", ");
    } else {
      error.value = err.response?.data?.message || "Register failed";
    }
  }
};
</script>

<template>
  <div>
    <h1>Register</h1>
    <p style="color:red" v-if="error">{{ error }}</p>

    <input v-model="name" placeholder="Name" />
    <input v-model="email" placeholder="Email" />
    <input v-model="password" type="password" placeholder="Password" />
    <input v-model="password_confirmation" type="password" placeholder="Confirm Password" />

    <button @click="register">Register</button>
  </div>
</template>