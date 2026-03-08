export default defineNuxtConfig({
  devtools: { enabled: true },
  srcDir: ".",
  app: {
    head: {
      title: "Personal Web",
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "description", content: "Portfolio personal y panel de noticias" }
      ],
      link: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
        { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&display=swap" }
      ]
    }
  },
  css: ["~/assets/css/main.css"],
  typescript: {
    strict: true
  },
  runtimeConfig: {
    // Define la contraseña del admin vía variable de entorno NUXT_ADMIN_PASSWORD
    adminPassword: process.env.NUXT_ADMIN_PASSWORD || "changeme"
  },
  modules: ["@pinia/nuxt"],
  nitro: {
    preset: "node-server"
  }
});
