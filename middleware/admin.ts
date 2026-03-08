export default defineNuxtRouteMiddleware((to) => {
  if (!to.path.startsWith("/admin")) return;
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated.value) {
    // Permite renderizar la pantalla de login en /admin sin redirigir.
    return;
  }
});
