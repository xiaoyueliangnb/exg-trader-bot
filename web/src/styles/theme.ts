import type { GlobalThemeOverrides } from "naive-ui";
import type { ThemeMode } from "@/stores/theme";

const font = '-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, "PingFang SC", "Microsoft YaHei", sans-serif';

function overrides(mode: ThemeMode): GlobalThemeOverrides {
  const dark = mode === "dark";
  const accent = dark ? "#4493f8" : "#0969da";
  const accentHover = dark ? "#58a6ff" : "#0860ca";
  const accentPressed = dark ? "#1f6feb" : "#0550ae";
  const bg = dark ? "#0d1117" : "#ffffff";
  const bg2 = dark ? "#010409" : "#f6f8fa";
  const panel = dark ? "#161b22" : "#ffffff";
  const line = dark ? "#30363d" : "#d0d7de";
  const text = dark ? "#e6edf3" : "#1f2328";
  const text2 = dark ? "#c9d1d9" : "#24292f";
  const muted = dark ? "#8b949e" : "#656d76";
  const hover = dark ? "rgba(56, 139, 253, 0.12)" : "rgba(9, 105, 218, 0.08)";
  const active = dark ? "rgba(56, 139, 253, 0.15)" : "rgba(9, 105, 218, 0.1)";
  return {
    common: {
      primaryColor: accent,
      primaryColorHover: accentHover,
      primaryColorPressed: accentPressed,
      primaryColorSuppl: accent,
      successColor: dark ? "#3fb950" : "#1a7f37",
      warningColor: dark ? "#d29922" : "#9a6700",
      errorColor: dark ? "#f85149" : "#d1242f",
      infoColor: accent,
      bodyColor: bg,
      cardColor: panel,
      modalColor: panel,
      popoverColor: panel,
      tableColor: panel,
      inputColor: bg2,
      borderColor: line,
      dividerColor: line,
      hoverColor: hover,
      textColor1: text,
      textColor2: text2,
      textColor3: muted,
      fontFamily: font,
      borderRadius: "6px",
      borderRadiusSmall: "4px",
    },
    Button: {
      textColorPrimary: "#ffffff",
      textColorHoverPrimary: "#ffffff",
      textColorPressedPrimary: "#ffffff",
      textColorFocusPrimary: "#ffffff",
      textColorDisabledPrimary: "#ffffff",
    },
    Layout: {
      color: bg,
      siderColor: bg2,
      headerColor: bg,
      siderBorderColor: line,
      headerBorderColor: line,
    },
    Menu: {
      itemTextColor: text2,
      itemIconColor: muted,
      itemTextColorHover: text,
      itemIconColorHover: text,
      itemTextColorActive: accent,
      itemTextColorActiveHover: accent,
      itemIconColorActive: accent,
      itemIconColorActiveHover: accent,
      itemColorHover: hover,
      itemColorActive: active,
      itemColorActiveHover: active,
    },
    DataTable: {
      thColor: dark ? "#161b22" : "#f6f8fa",
      tdColor: panel,
      tdColorHover: dark ? "#1c2128" : "#f6f8fa",
      borderColor: line,
      thTextColor: muted,
    },
  };
}

export function themeOverrides(mode: ThemeMode): GlobalThemeOverrides {
  return overrides(mode);
}
