import type { Post } from "~/types";

const STORAGE_KEY = "nuxt-personal-posts";

const defaultPosts: Post[] = [];

export const usePosts = () => {
  const posts = useState<Post[]>("posts", () => [...defaultPosts]);

  const loadFromStorage = () => {
    if (!process.client) return;
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as Post[];
        posts.value = parsed.filter((post) => post.id !== "welcome");
      } catch (e) {
        console.warn("No se pudo leer posts del storage", e);
      }
    }
  };

  const persist = () => {
    if (process.client) localStorage.setItem(STORAGE_KEY, JSON.stringify(posts.value));
  };

  if (process.client && posts.value.length === defaultPosts.length) {
    loadFromStorage();
  }

  watch(posts, persist, { deep: true });

  const add = (input: Omit<Post, "id" | "createdAt">) => {
    posts.value.unshift({
      ...input,
      id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2),
      createdAt: new Date().toISOString()
    });
  };

  const update = (id: string, input: Partial<Post>) => {
    posts.value = posts.value.map((p) => (p.id === id ? { ...p, ...input } : p));
  };

  const remove = (id: string) => {
    posts.value = posts.value.filter((p) => p.id !== id);
  };

  return { posts, add, update, remove };
};
