import api from "./api";
import type { ReactionType } from "@/types/reaction";

export const react = async (postId: number, type: ReactionType) => {
  const res = await api.post(`/posts/${postId}/reactions`, { type });
  return res.data;
};

export const unreact = async (postId: number) => {
  const res = await api.delete(`/posts/${postId}/reactions`);
  return res.data;
};