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

const credentials = reactive({
  username: "",
  password: ""
});

const editingId = ref<string | null>(null);
const loginError = ref("");
const formError = ref("");

const resetForm = () => {
  form.title = "";
  form.description = "";
  form.image = "";
  form.logo = "";
  form.links = [];
  editingId.value = null;
};

const submit = () => {
  if (!form.title || !form.description) {
    formError.value = "Título y descripción son obligatorios.";
    return;
  }

  if (editingId.value) {
    update(editingId.value, { ...form });
  } else {
    add({ ...form });
  }

  resetForm();
  formError.value = "";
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
  const ok = login(credentials.username, credentials.password);

  if (!ok) {
    loginError.value = "Usuario o contraseña incorrectos.";
    return;
  }

  loginError.value = "";
  credentials.password = "";
};

const doLogout = () => {
  logout();
  credentials.password = "";
  loginError.value = "";
};
</script>

<template>
  <section class="card admin-panel">
    <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
      <div>
        <span class="pill">Administración</span>
        <h1>Gestión de publicaciones</h1>
        <p class="muted">Crea, edita y elimina contenido del portal.</p>
      </div>
      <button v-if="isAuthenticated" class="btn secondary" @click="doLogout">Cerrar sesión</button>
    </div>

    <div v-if="!isAuthenticated" class="login-panel">
      <form @submit.prevent="attemptLogin">
        <div>
          <label for="admin-username">Nombre de usuario</label>
          <input id="admin-username" v-model="credentials.username" type="text" placeholder="admin" autocomplete="username" />
        </div>

        <div>
          <label for="admin-password">Contraseña</label>
          <input id="admin-password" v-model="credentials.password" type="password" placeholder="********" autocomplete="current-password" />
        </div>

        <button class="btn" type="submit">Ingresar</button>
      </form>

      <p v-if="loginError" class="error-text">{{ loginError }}</p>
      <p class="muted" style="margin-top:10px; font-size:0.9rem;">
        Configura <code>NUXT_ADMIN_USERNAME</code> y <code>NUXT_ADMIN_PASSWORD</code> en tu archivo <code>.env</code>.
      </p>
    </div>

    <div v-else class="admin-grid">
      <div class="card">
        <h3 style="margin-top:0;">{{ editingId ? "Editar entrada" : "Nueva entrada" }}</h3>

        <div class="form-grid">
          <div>
            <label>Título</label>
            <input v-model="form.title" placeholder="Título" />
          </div>

          <div>
            <label>Descripción</label>
            <textarea v-model="form.description" rows="4" placeholder="Descripción"></textarea>
          </div>

          <div class="inline-fields">
            <div>
              <label>Imagen principal (URL)</label>
              <input v-model="form.image" placeholder="https://..." />
            </div>
            <div>
              <label>Logo (URL)</label>
              <input v-model="form.logo" placeholder="https://..." />
            </div>
          </div>

          <div>
            <label>Links</label>
            <div v-for="(link, i) in form.links" :key="i" class="link-row">
              <input v-model="link.label" placeholder="Etiqueta" />
              <input v-model="link.url" placeholder="https://..." />
              <button class="btn secondary" type="button" @click="removeLink(i)">Quitar</button>
            </div>
            <button class="btn secondary" type="button" style="margin-top:8px;" @click="addLink">Agregar link</button>
          </div>

          <div class="form-actions">
            <button class="btn" type="button" @click="submit">{{ editingId ? "Actualizar" : "Publicar" }}</button>
            <button v-if="editingId" class="btn secondary" type="button" @click="resetForm">Cancelar edición</button>
          </div>
          <p v-if="formError" class="error-text">{{ formError }}</p>
        </div>
      </div>

      <div class="card">
        <h3 style="margin-top:0;">Publicaciones registradas</h3>

        <div v-if="!posts.length" class="muted">No hay registros.</div>

        <div v-else class="post-list">
          <div v-for="post in posts" :key="post.id" class="post-list-item">
            <div class="post-list-head">
              <div>
                <h4 style="margin:0 0 4px;">{{ post.title }}</h4>
                <p class="muted" style="margin:0; font-size:0.92rem;">{{ post.description }}</p>
              </div>
              <div class="item-actions">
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
