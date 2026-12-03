<script setup lang="ts">
import { useThemeStore } from "@/stores/theme";
import { themeOverrides } from "@/styles/theme";
import { darkTheme, dateZhCN, NConfigProvider, NDialogProvider, NMessageProvider, zhCN } from "naive-ui";
import { computed } from "vue";

const theme = useThemeStore();
const naiveTheme = computed(() => (theme.mode === "dark" ? darkTheme : null));
const overrides = computed(() => themeOverrides(theme.mode));
</script>

<template>
  <n-config-provider :theme="naiveTheme" :theme-overrides="overrides" :locale="zhCN" :date-locale="dateZhCN">
    <n-message-provider>
      <n-dialog-provider>
        <router-view />
      </n-dialog-provider>
    </n-message-provider>
  </n-config-provider>
</template>
