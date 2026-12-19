import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// Date de compilation (AAAA-MM-JJ), pour signaler hors ligne une version ancienne.
// SOURCE_DATE_EPOCH (secondes) la fixe pour des compilations reproductibles.
const epoch = Number(process.env.SOURCE_DATE_EPOCH);
const buildDate = (Number.isFinite(epoch) && epoch > 0 ? new Date(epoch * 1000) : new Date()).toISOString().slice(0, 10);

export default defineConfig({
  plugins: [vue()],
  clearScreen: false,
  server: { port: 1420, strictPort: true, host: "127.0.0.1" },
  envPrefix: ["VITE_"],
  define: { __BUILD_DATE__: JSON.stringify(buildDate) },
  build: { target: ["es2022", "chrome105", "safari15"] }
});
