<template>
  <header style="display:flex; align-items:center; justify-content:space-between; margin-bottom:28px;">
    <NuxtLink to="/" style="font-weight:700; letter-spacing:0.5px; color:var(--text);">
      <span class="pill">Personal</span>
      <span style="margin-left:10px;">Web</span>
    </NuxtLink>
    <nav style="display:flex; gap:14px; align-items:center;">
      <NuxtLink to="/about" class="pill" style="background:rgba(41,216,255,0.16); color:#b6f2ff;">About</NuxtLink>
      <NuxtLink to="/admin" class="pill" style="background:rgba(108,99,255,0.18); color:#dcd8ff;">Admin</NuxtLink>
    </nav>
  </header>
</template>
