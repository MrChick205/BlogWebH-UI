<script setup lang="ts">
defineProps<{ media: any[] }>();
</script>

<template>
  <div v-if="media?.length" class="media">

    <div v-if="media.length === 1">
      <component
        :is="media[0].type === 'image' ? 'img' : 'video'"
        :src="media[0].url"
        class="one"
        v-bind="media[0].type === 'video' ? { controls: true } : {}"
      />
    </div>

    <div v-else-if="media.length === 2" class="grid-2">
      <component
        v-for="m in media"
        :key="m.id"
        :is="m.type === 'image' ? 'img' : 'video'"
        :src="m.url"
      />
    </div>

    <div v-else-if="media.length === 3">
      <component
        :is="media[0].type === 'image' ? 'img' : 'video'"
        :src="media[0].url"
        class="big"
      />
      <div class="grid-2 small">
        <component
          v-for="m in media.slice(1)"
          :key="m.id"
          :is="m.type === 'image' ? 'img' : 'video'"
          :src="m.url"
        />
      </div>
    </div>

    <div v-else class="grid-2">
      <div v-for="(m,i) in media.slice(0,4)" :key="m.id" class="item">
        <component
          :is="m.type === 'image' ? 'img' : 'video'"
          :src="m.url"
        />

        <div v-if="i === 3 && media.length > 4" class="overlay">
          +{{ media.length - 4 }}
        </div>
      </div>
    </div>

  </div>
</template>

<style scoped>
.media img,
.media video {
  width: 100%;
  object-fit: cover;
  border-radius: 10px;
}

.one {
  height: 400px;
}

.big {
  height: 250px;
}

.grid-2 {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 5px;
}

.grid-2 img,
.grid-2 video {
  height: 200px;
}

.small img,
.small video {
  height: 140px;
}

.item {
  position: relative;
}

.overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 22px;
  font-weight: bold;
  border-radius: 10px;
}
</style>