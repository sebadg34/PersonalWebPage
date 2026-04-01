<script setup lang="ts">
const { posts: featuredPosts } = usePosts();

const solutions = [
  {
    title: "Arquitectura de productos digitales",
    description: "Diseño técnico y funcional para plataformas web escalables orientadas a negocio."
  },
  {
    title: "Automatización y eficiencia operativa",
    description: "Integraciones y flujos inteligentes para reducir tareas manuales y tiempos de entrega."
  },
  {
    title: "Evolución continua",
    description: "Mejora de sistemas existentes con enfoque en experiencia, rendimiento y mantenibilidad."
  }
];
</script>

<template>
  <section class="hero card">
    <div class="hero-layout">
      <div>
        <h1>Soluciones e innovación para empresas del área tech</h1>
        <p>
          Construimos productos digitales con enfoque en impacto real, velocidad de implementación y calidad técnica.
        </p>
        <div class="hero-actions">
          <NuxtLink class="btn" to="/about">Conocer Oniova</NuxtLink>
        </div>
      </div>

      <div class="abstract-scene" aria-hidden="true">
        <span class="shape shape-a" />
        <span class="shape shape-b" />
        <span class="shape shape-c" />
        <span class="shape shape-d" />
      </div>
    </div>
  </section>

  <section class="card">
    <div class="section-head">
      <h2>Qué hacemos en Oniova</h2>
    </div>

    <div class="solutions-grid">
      <article v-for="item in solutions" :key="item.title" class="solution-card">
        <h3>{{ item.title }}</h3>
        <p>{{ item.description }}</p>
      </article>
    </div>
  </section>

  <section>
    <div class="section-head">
      <h2>Publicaciones recientes</h2>
    </div>

    <div v-if="featuredPosts.length" class="grid">
      <PostCard v-for="post in featuredPosts" :key="post.id" :post="post" />
    </div>

    <article v-else class="card empty-state">
      <h3>Sin novedades por el momento</h3>
      <p class="muted">No hay publicaciones recientes disponibles. Pronto compartiremos nuevo contenido.</p>
    </article>
  </section>
</template>
