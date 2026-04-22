import api from "./api";

export const getPosts = () => api.get("/posts");

export const getPost = (id: number) => api.get(`/posts/${id}`);

export const createPost = (data: FormData) =>
  api.post("/posts", data);

export const updatePost = (id: number, data: FormData) =>
  api.post(`/posts/${id}?_method=PUT`, data);