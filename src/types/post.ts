import type { User } from "./auth";

export interface Media {
  id: number;
  post_id: number;
  url: string;
  type: "image" | "video";
}

export interface Post {
  id: number;
  user_id: number;
  content: string;
  privacy: "public" | "friends" | "private";
  created_at: string;
  user: User;
  media: Media[];

  comments_count?: number;
  reactions_count?: number;
}