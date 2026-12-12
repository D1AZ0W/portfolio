import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rolldownOptions: {
      input: { formal: "index.html", room: "room/index.html" },
    },
  },
});
