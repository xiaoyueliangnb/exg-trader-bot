import { reactive } from "vue";

const palettes = {
  dark: {
    gold: "#4493f8",
    mint: "#3fb950",
    bad: "#f85149",
    muted: "#8b949e",
    line: "#30363d",
    panel: "#161b22",
    text: "#e6edf3",
    heat0: "#0d1117",
  },
  light: {
    gold: "#0969da",
    mint: "#1a7f37",
    bad: "#d1242f",
    muted: "#656d76",
    line: "#d0d7de",
    panel: "#ffffff",
    text: "#1f2328",
    heat0: "#f6f8fa",
  },
};

export const COLOR = reactive({ ...palettes.dark });

export function applyChartColors(mode: "dark" | "light") {
  Object.assign(COLOR, palettes[mode]);
}

export function tip(extra: Record<string, unknown> = {}) {
  return {
    backgroundColor: COLOR.panel,
    borderColor: COLOR.line,
    textStyle: { color: COLOR.text },
    ...extra,
  };
}

export function categoryAxis(data: Array<string | number>) {
  return {
    type: "category" as const,
    data,
    axisLine: { lineStyle: { color: COLOR.line } },
    axisTick: { show: false },
    axisLabel: { color: COLOR.muted },
  };
}

export function valueAxis(name?: string) {
  return {
    type: "value" as const,
    name,
    nameTextStyle: { color: COLOR.muted },
    axisLabel: { color: COLOR.muted },
    splitLine: { lineStyle: { color: COLOR.line } },
  };
}
