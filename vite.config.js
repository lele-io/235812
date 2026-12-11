import { defineConfig } from "vite";
import { resolve } from "node:path";
// Served at cupidium.xyz/235812/ (user site lele-io.github.io has the cupidium.xyz domain), so the base is "/235812/".
// Two pages: the game (index.html) and the developer page (dev.html).
export default defineConfig(() => ({
  base: "/235812/",
  server: { port: 5173 },
  build: {
    rolldownOptions: {
      input: { main: resolve(import.meta.dirname, "index.html"), dev: resolve(import.meta.dirname, "dev.html") },
      // big libraries in their own files: they download in parallel with the game code and stay cached across game updates
      // (a deploy only changes the small game chunk, so returning players skip ~4 MB)
      output: { codeSplitting: { groups: [
        { name: "rapier", test: /node_modules[\/]@dimforge/ },
        { name: "three", test: /node_modules[\/]three/ },
      ] } },
    },
  },
}));
