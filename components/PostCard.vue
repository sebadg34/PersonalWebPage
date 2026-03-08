<script setup lang="ts">
import type { Post } from "~/types";

const props = defineProps<{
  post: Post;
}>();
</script>

<template>
  <article class="card" style="display:flex; flex-direction:column; gap:12px; min-height:260px;">
    <div style="display:flex; gap:12px; align-items:center;">
      <img v-if="post.logo" :src="post.logo" alt="Logo" class="logo-preview" />
      <span class="pill">{{ new Date(post.createdAt).toLocaleDateString() }}</span>
    </div>
    <div>
      <h3 style="margin:4px 0 8px;">{{ post.title }}</h3>
      <p style="color:var(--muted); margin:0;">{{ post.description }}</p>
    </div>
    <img v-if="post.image" :src="post.image" alt="Imagen" style="width:100%; border-radius:12px; object-fit:cover; max-height:180px;" />
    <div style="display:flex; gap:10px; flex-wrap:wrap;">
      <a v-for="link in post.links" :key="link.url" class="pill" :href="link.url" target="_blank" rel="noopener">
        {{ link.label || link.url }}
      </a>
    </div>
  </article>
</template>
