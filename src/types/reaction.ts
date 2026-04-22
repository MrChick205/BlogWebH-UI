export type ReactionType = "like" | "love" | "haha" | "sad" | "angry";

export interface Reaction {
  id: number;
  post_id: number;
  user_id: number;
  type: ReactionType;
}