import { defineStore } from "pinia";
import { loginApi, registerApi } from "@/services/auth";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null as any,
    token: localStorage.getItem("token") as string | null,
  }),

  actions: {
    async login(form: { email: string; password: string }) {
      const res = await loginApi(form);

      this.user = res.data.user;
      this.token = res.data.token;

      if (this.token) {
        localStorage.setItem("token", this.token);
      }
    },

    async register(form: any) {
      await registerApi(form);
    },
    logout() {
      this.user = null;
      this.token = null;
      localStorage.removeItem("token");
    },
  },
  
});