import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";

export default defineConfig([
  globalIgnores(["dist/", ".firebase/", ".idea/", ".local/"]),
  js.configs.recommended,
  {
    files: ["src/**/*.{js,jsx}"],
    extends: [js.configs.recommended],
    languageOptions: {
      globals: { ...globals.browser, __BUILD_TIME__: "readonly" },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: { "no-empty": ["error", { allowEmptyCatch: true }] },
  },
  {
    files: ["analyze_loop.js", "vite.config.js"],
    languageOptions: { globals: globals.nodeBuiltin },
  },
]);
