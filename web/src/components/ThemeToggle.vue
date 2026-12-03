<script setup lang="ts">
import { useThemeStore } from "@/stores/theme";
import { computed } from "vue";

const theme = useThemeStore();
const toLight = computed(() => theme.mode === "dark");
const label = computed(() => (toLight.value ? "切换到明亮" : "切换到暗黑"));
</script>

<template>
  <button type="button" class="theme-btn" :aria-label="label" :title="label" @click="theme.toggle()">
    <svg v-if="toLight" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
    <svg v-else viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 14.5A8.5 8.5 0 1 1 9.5 3 7 7 0 0 0 21 14.5z" />
    </svg>
  </button>
</template>

<style scoped>
.theme-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: var(--panel);
  color: var(--text);
  cursor: pointer;
}

.theme-btn:hover { border-color: var(--accent); color: var(--accent); }

svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style>
