import { addons } from "storybook/manager-api";
import { create } from "storybook/theming/create";

const deepdimensionTheme = create({
  base: "light",

  brandTitle: "DeepDimension Design System",
  brandUrl: "https://github.com/deepdimension/design-system",
  brandImage: "/logo.svg",
  brandTarget: "_self",

  // Brand colors — pulled from 00-foundation/tokens.json
  colorPrimary: "#23545b", // teal-500 (Transformative Teal)
  colorSecondary: "#23545b", // accent of sidebar — keep teal so coral stays special

  // App chrome
  appBg: "#f7f9fa", // gray-50
  appContentBg: "#ffffff", // gray-0
  appPreviewBg: "#ffffff",
  appBorderColor: "#dde2e6", // gray-200
  appBorderRadius: 12,

  // Text
  textColor: "#0f1316", // gray-900
  textInverseColor: "#ffffff",
  textMutedColor: "#6b757e", // gray-500

  // Toolbar
  barTextColor: "#363d45", // gray-700
  barSelectedColor: "#23545b", // teal-500
  barHoverColor: "#1d4951", // teal-600
  barBg: "#ffffff",

  // Form controls
  inputBg: "#ffffff",
  inputBorder: "#c2c9d0", // gray-300
  inputTextColor: "#0f1316",
  inputBorderRadius: 10, // matches our --radius-md

  // Typography
  fontBase:
    'Freesentation, Pretendard, -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif',
  fontCode: 'ui-monospace, SFMono-Regular, Menlo, "Cascadia Mono", monospace',
});

addons.setConfig({
  theme: deepdimensionTheme,
  sidebar: {
    showRoots: true,
  },
  toolbar: {
    title: { hidden: false },
    zoom: { hidden: false },
    eject: { hidden: true },
    copy: { hidden: false },
    fullscreen: { hidden: false },
  },
});
