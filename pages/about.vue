<script setup lang="ts">
const profile = reactive({
  name: "Tu nombre",
  role: "Desarrollador .NET + Vue",
  bio: "Breve descripción de quién eres, qué construyes y qué te motiva.",
  highlights: ["ASP.NET Core", "Vue 3 / Nuxt", "Arquitectura limpia", "DevOps básico"]
});
</script>

<template>
  <section class="card">
    <p class="pill">About</p>
    <h1 style="margin:10px 0;">{{ profile.name }}</h1>
    <p style="color:var(--muted); margin:0 0 12px;">{{ profile.role }}</p>
    <p style="max-width:720px; color:var(--text); line-height:1.6;">{{ profile.bio }}</p>

    <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:16px;">
      <span v-for="item in profile.highlights" :key="item" class="pill">{{ item }}</span>
    </div>
  </section>
</template>
