<script setup lang="ts">
import type { Post } from "~/types";

const props = defineProps<{
  post: Post;
}>();
</script>

<template>
  <article class="card post-card">
    <div class="post-meta">
      <img v-if="post.logo" :src="post.logo" alt="Logo" class="logo-preview" />
      <span class="pill">{{ new Date(post.createdAt).toLocaleDateString() }}</span>
    </div>

    <div>
      <h3 style="margin:2px 0 8px;">{{ post.title }}</h3>
      <p class="muted" style="margin:0;">{{ post.description }}</p>
    </div>

    <img v-if="post.image" :src="post.image" alt="Imagen" class="post-image" />

    <div style="display:flex; gap:8px; flex-wrap:wrap;">
      <a v-for="link in post.links" :key="link.url" class="pill" :href="link.url" target="_blank" rel="noopener">
        {{ link.label || link.url }}
      </a>
    </div>
  </article>
</template>
