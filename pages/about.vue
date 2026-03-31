<script setup lang="ts">
const profile = reactive({
  company: "Oniova",
  mission:
    "Impulsamos soluciones tecnológicas que combinan innovación, claridad operativa y ejecución robusta para empresas en crecimiento.",
  founder: "Sebastián Delgado G.",
  role: "Dueño, Programador y Fundador",
  highlights: ["Estrategia digital", "Desarrollo de software", "Innovación aplicada", "Entrega orientada a resultados"]
});
</script>

<template>
  <section class="about-layout">
    <article class="card about-main">
      <span class="pill pill-lime">Sobre {{ profile.company }}</span>
      <h1>{{ profile.company }}: soluciones e innovación tech</h1>
      <p class="muted" style="max-width: 760px; line-height: 1.65;">
        {{ profile.mission }}
      </p>

      <div class="about-tags">
        <span v-for="item in profile.highlights" :key="item" class="pill">{{ item }}</span>
      </div>

      <div class="about-geometry" aria-hidden="true">
        <span class="geo geo-1" />
        <span class="geo geo-2" />
        <span class="geo geo-3" />
      </div>
    </article>

    <aside class="card founder-card">
      <span class="pill">Founder</span>
      <h2>{{ profile.founder }}</h2>
      <p class="muted">{{ profile.role }}</p>
      <p>
        Lidero Oniova con un enfoque técnico y de producto, conectando visión de negocio con implementaciones de software sostenibles.
      </p>
    </aside>
  </section>
</template>
