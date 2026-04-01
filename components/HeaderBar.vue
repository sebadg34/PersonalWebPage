<template>
  <header class="topbar">
    <NuxtLink to="/" class="brand-link">
      <span class="brand-logo-shell">
        <img :src="logoOniova" alt="Logo Oniova" class="brand-logo">
      </span>
      <span class="brand-wrap">
        <span class="brand-name">Oniova</span>
        <span class="brand-sub">Soluciones e Innovación Tech</span>
      </span>
    </NuxtLink>

    <nav class="nav-links">
      <NuxtLink to="/" class="nav-link">Inicio</NuxtLink>
      <NuxtLink to="/about" class="nav-link">Nosotros</NuxtLink>
    </nav>
  </header>
</template>

<script setup lang="ts">
import logoOniova from "~/assets/placeholder_oniova.png";
</script>
