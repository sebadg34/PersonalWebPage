<script setup lang="ts">
const { posts: featuredPosts } = usePosts();
</script>

<template>
  <section class="hero card">
    <div class="hero-content">
      <p class="pill">Hola 👋</p>
      <h1 style="margin:12px 0 10px; font-size:42px; line-height:1.05;">
        Construyamos algo <span style="color:var(--accent-2);">bonito</span> y <span style="color:var(--accent);">rápido</span>.
      </h1>
      <p style="max-width:620px; color:var(--muted);">
        Portfolio personal con un panel para publicar noticias. Nuxt 3 + estilo oscuro geométrico.
      </p>
      <div style="display:flex; gap:12px; margin-top:18px;">
        <NuxtLink class="btn" to="/admin">Ir al panel</NuxtLink>
        <NuxtLink class="btn secondary" to="/about">Sobre mí</NuxtLink>
      </div>
      <div class="shape-grid">
        <div v-for="n in 8" :key="n" class="shape" />
      </div>
    </div>
  </section>

  <section style="margin-top:32px;">
    <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">
      <h2 style="margin:0;">Últimas notas</h2>
      <NuxtLink to="/admin" class="pill">Gestionar</NuxtLink>
    </div>
    <div class="grid">
      <PostCard v-for="post in featuredPosts" :key="post.id" :post="post" />
      <p v-if="!featuredPosts.length" style="color:var(--muted);">Aún no hay publicaciones.</p>
    </div>
  </section>
</template>
