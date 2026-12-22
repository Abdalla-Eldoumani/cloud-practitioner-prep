import { defineConfig, minimal2023Preset } from "@vite-pwa/assets-generator/config";

// The icon set comes from one drawing. Phones crop the maskable icon to a circle
// and fill the corners of the Apple one, so both get the site's blue behind them.
const background = "#abdefd";

export default defineConfig({
  preset: {
    ...minimal2023Preset,
    maskable: { sizes: [512], padding: 0.35, resizeOptions: { fit: "contain", background } },
    apple: { sizes: [180], padding: 0.25, resizeOptions: { fit: "contain", background } },
  },
  images: ["public/favicon.svg"],
});
