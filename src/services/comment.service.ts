import api from "./api";

export const getComments = async (postId: number) => {
  const res = await api.get(`/posts/${postId}/comments`);
  return res.data;
};

export const createComment = async (postId: number, content: string) => {
  const res = await api.post(`/posts/${postId}/comments`, { content });
  return res.data;
};