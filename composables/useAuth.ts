export const useAuth = () => {
  const state = useState("auth", () => ({
    loggedIn: false
  }));

  const login = (username: string, password: string) => {
    const config = useRuntimeConfig();
    if (!username || !password) return false;

    const expectedUsername = config.public.adminUsername;
    const expectedPassword = config.public.adminPassword;

    const ok = username.trim() === expectedUsername && password === expectedPassword;
    state.value.loggedIn = ok;

    if (process.client) {
      localStorage.setItem("admin-auth", ok ? "1" : "0");
    }

    return ok;
  };

  const logout = () => {
    state.value.loggedIn = false;
    if (process.client) localStorage.removeItem("admin-auth");
  };

  if (process.client && localStorage.getItem("admin-auth") === "1") {
    state.value.loggedIn = true;
  }

  return {
    isAuthenticated: computed(() => state.value.loggedIn),
    login,
    logout
  };
};
