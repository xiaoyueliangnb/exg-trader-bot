import { applyChartColors } from "@/charts/theme";
import { defineStore } from "pinia";
import { ref, watch } from "vue";

export type ThemeMode = "dark" | "light";

const KEY = "jifen_theme";

function storedMode(): ThemeMode {
  return localStorage.getItem(KEY) === "light" ? "light" : "dark";
}

export const useThemeStore = defineStore("theme", () => {
  const mode = ref<ThemeMode>(storedMode());

  function apply(next: ThemeMode) {
    document.documentElement.dataset.theme = next;
    localStorage.setItem(KEY, next);
    applyChartColors(next);
  }

  function toggle() {
    mode.value = mode.value === "dark" ? "light" : "dark";
  }

  watch(mode, apply, { immediate: true });

  return { mode, toggle };
});
