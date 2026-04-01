export default defineNuxtConfig({
  devtools: { enabled: true },
  srcDir: ".",
  app: {
    head: {
      title: "Oniova",
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "description", content: "Oniova: soluciones e innovación para empresas del área tech" }
      ],
      link: [
        { rel: "icon", type: "image/png", href: "/placeholder_oniova.png" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Sora:wght@600;700;800&display=swap"
        }
      ]
    }
  },
  css: ["~/assets/css/main.css"],
  typescript: {
    strict: true
  },
  runtimeConfig: {
    public: {
      // Demo local: credenciales usadas por login de frontend.
      adminUsername: process.env.NUXT_ADMIN_USERNAME || "admin",
      adminPassword: process.env.NUXT_ADMIN_PASSWORD || "changeme"
    }
  },
  modules: ["@pinia/nuxt"],
  nitro: {
    preset: process.env.VERCEL ? "vercel" : "node-server"
  }
});
