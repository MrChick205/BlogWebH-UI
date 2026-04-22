import type { User } from "./auth";

export interface Comment {
  id: number;
  post_id: number;
  user_id: number;
  content: string;
  user?: User;
  created_at: string;
}