<script setup lang="ts">
import { ref } from "vue";
import { react } from "@/services/reaction.service";
import type { ReactionType } from "@/types/reaction";

import {
  ThumbsUp,
  Heart,
  Laugh,
  Frown,
  Angry
} from "lucide-vue-next";

const props = defineProps<{
  post: any;
  reload: () => Promise<void>;
}>();

const showPicker = ref(false);
const hoverStats = ref(false);

const handleReact = async (type: ReactionType) => {
  await react(props.post.id, type);
  showPicker.value = false;
  await props.reload();
};
</script>

<template>
  <div
    class="reaction"
    @mouseenter="hoverStats = true"
    @mouseleave="hoverStats = false"
  >

    <div class="btn" @click="showPicker = !showPicker">
      <ThumbsUp :size="16" />
      {{ props.post.reactions_count }}
    </div>

    <div v-if="hoverStats" class="box">
      <div v-if="props.post.like_count"><ThumbsUp :size="14"/> {{ props.post.like_count }}</div>
      <div v-if="props.post.love_count"><Heart :size="14"/> {{ props.post.love_count }}</div>
      <div v-if="props.post.haha_count"><Laugh :size="14"/> {{ props.post.haha_count }}</div>
      <div v-if="props.post.sad_count"><Frown :size="14"/> {{ props.post.sad_count }}</div>
      <div v-if="props.post.angry_count"><Angry :size="14"/> {{ props.post.angry_count }}</div>
    </div>

    <div v-if="showPicker" class="picker">
      <ThumbsUp @click="handleReact('like')" />
      <Heart @click="handleReact('love')" />
      <Laugh @click="handleReact('haha')" />
      <Frown @click="handleReact('sad')" />
      <Angry @click="handleReact('angry')" />
    </div>

  </div>
</template>

<style scoped>
.reaction {
  position: relative;
}

.btn {
  display: flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
}

.btn:hover {
  color: #3b82f6;
}

.box {
  position: absolute;
  bottom: 25px;
  left: 0;
  background: #27272a;
  padding: 6px 10px;
  border-radius: 10px;
  display: flex;
  gap: 10px;
  font-size: 13px;
}

.picker {
  position: absolute;
  top: -45px;
  left: 0;
  background: #27272a;
  padding: 6px 10px;
  border-radius: 20px;
  display: flex;
  gap: 10px;
}

.picker svg {
  cursor: pointer;
  transition: 0.2s;
}

.picker svg:hover {
  transform: scale(1.2);
}
</style>