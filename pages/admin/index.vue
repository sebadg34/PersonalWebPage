<script setup lang="ts">
import type { Post } from "~/types";

const { isAuthenticated, login, logout } = useAuth();
const { posts, add, update, remove } = usePosts();

const form = reactive<Omit<Post, "id" | "createdAt">>({
  title: "",
  description: "",
  image: "",
  logo: "",
  links: []
});

const editingId = ref<string | null>(null);
const passwordInput = ref("");
const error = ref("");

const resetForm = () => {
  form.title = "";
  form.description = "";
  form.image = "";
  form.logo = "";
  form.links = [];
  editingId.value = null;
};

const submit = () => {
  if (!form.title || !form.description) return (error.value = "Título y descripción son obligatorios");
  if (editingId.value) {
    update(editingId.value, { ...form });
  } else {
    add({ ...form });
  }
  resetForm();
  error.value = "";
};

const editPost = (post: Post) => {
  editingId.value = post.id;
  Object.assign(form, {
    title: post.title,
    description: post.description,
    image: post.image || "",
    logo: post.logo || "",
    links: post.links || []
  });
};

const addLink = () => form.links.push({ label: "", url: "" });
const removeLink = (i: number) => form.links.splice(i, 1);

const attemptLogin = () => {
  const ok = login(passwordInput.value);
  if (!ok) {
    error.value = "Contraseña incorrecta";
  } else {
    error.value = "";
  }
  passwordInput.value = "";
};
</script>

<template>
  <section class="card">
    <div style="display:flex; justify-content:space-between; align-items:center; gap:12px;">
      <div>
        <p class="pill">Panel Admin</p>
        <h1 style="margin:6px 0;">Publicaciones</h1>
        <p style="color:var(--muted); margin:0;">Crear, editar y borrar entradas.</p>
      </div>
      <button v-if="isAuthenticated" class="btn secondary" @click="logout">Salir</button>
    </div>

    <div v-if="!isAuthenticated" style="margin-top:20px; max-width:360px;">
      <label>Contraseña</label>
      <input v-model="passwordInput" type="password" placeholder="Ingresa la contraseña" />
      <button class="btn" style="margin-top:10px;" @click="attemptLogin">Ingresar</button>
      <p v-if="error" style="color:#ffb3b3;">{{ error }}</p>
      <p style="color:var(--muted); margin-top:8px; font-size:13px;">
        Configura la variable de entorno NUXT_ADMIN_PASSWORD para definir la clave.
      </p>
    </div>

    <div v-else style="display:grid; grid-template-columns:1.1fr 1fr; gap:18px; margin-top:20px;">
      <div class="card" style="margin:0;">
        <h3 style="margin-top:0;">Nueva entrada</h3>
        <div style="display:grid; gap:10px;">
          <div>
            <label>Título</label>
            <input v-model="form.title" placeholder="Título" />
          </div>
          <div>
            <label>Descripción</label>
            <textarea v-model="form.description" rows="3" placeholder="Descripción"></textarea>
          </div>
          <div class="logo-upload">
            <div style="flex:1;">
              <label>Imagen principal (URL)</label>
              <input v-model="form.image" placeholder="https://..." />
            </div>
            <div style="flex:1;">
              <label>Logo (URL)</label>
              <input v-model="form.logo" placeholder="https://..." />
            </div>
          </div>
          <div>
            <label>Links</label>
            <div v-for="(link, i) in form.links" :key="i" style="display:flex; gap:8px; margin-top:6px;">
              <input v-model="link.label" placeholder="Etiqueta" />
              <input v-model="link.url" placeholder="https://..." />
              <button class="btn secondary" type="button" @click="removeLink(i)">X</button>
            </div>
            <button class="btn secondary" type="button" style="margin-top:6px;" @click="addLink">Agregar link</button>
          </div>
          <div style="display:flex; gap:8px; align-items:center;">
            <button class="btn" type="button" @click="submit">{{ editingId ? "Actualizar" : "Publicar" }}</button>
            <button v-if="editingId" class="btn secondary" type="button" @click="resetForm">Cancelar edición</button>
            <p v-if="error" style="color:#ffb3b3; margin:0 0 0 6px;">{{ error }}</p>
          </div>
        </div>
      </div>

      <div class="card" style="margin:0;">
        <h3 style="margin-top:0;">Tus posts</h3>
        <div v-if="!posts.length" style="color:var(--muted);">No hay registros.</div>
        <div v-else style="display:flex; flex-direction:column; gap:12px;">
          <div v-for="post in posts" :key="post.id" class="card" style="margin:0; padding:14px; background:rgba(255,255,255,0.02);">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
              <div>
                <h4 style="margin:0;">{{ post.title }}</h4>
                <p style="margin:0; color:var(--muted); font-size:14px;">{{ post.description }}</p>
              </div>
              <div style="display:flex; gap:8px;">
                <button class="btn secondary" type="button" @click="editPost(post)">Editar</button>
                <button class="btn secondary" type="button" @click="remove(post.id)">Borrar</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
