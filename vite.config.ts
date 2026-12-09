import { resolve } from "node:path";
import vue from "@vitejs/plugin-vue";
import vueJsx from "@vitejs/plugin-vue-jsx";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [vue(), vueJsx()],
  publicDir: false,
  build: {
    lib: {
      entry: resolve(import.meta.dirname, "src/index.ts"),
      name: "PureTable",
      fileName: format => `index.${format}.js`,
      cssFileName: "style"
    },
    rollupOptions: {
      treeshake: true,
      external: ["vue", "element-plus", "@farfarfun-ui/utils", "sortablejs"],
      output: {
        globals: {
          vue: "Vue",
          "element-plus": "ElementPlus",
          "@farfarfun-ui/utils": "FarfarfunUiUtils",
          sortablejs: "Sortable"
        },
        exports: "named"
      }
    }
  }
});
