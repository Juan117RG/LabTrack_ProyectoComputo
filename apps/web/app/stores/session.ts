import { defineStore } from "pinia";

// Pinia comparte el token entre pantallas. La cookie de renovación sigue siendo HttpOnly.
export const useSessionStore = defineStore("session", () => {
  const accessToken = ref<string | null>(null);
  return { accessToken };
});
