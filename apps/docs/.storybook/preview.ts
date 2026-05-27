import type { Preview } from "@storybook/react-vite";
import "./global.css";

const preview: Preview = {
  parameters: {
    backgrounds: {
      values: [
        { name: "default", value: "#ffffff" },
        { name: "subtle", value: "#f7f9fa" },
        { name: "muted", value: "#eef1f3" },
        { name: "brand", value: "#23545b" },
        { name: "inverse", value: "#0f1316" },
      ],
      default: "default",
    },
    layout: "centered",
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
};

export default preview;
