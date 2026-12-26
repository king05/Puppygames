import js from "@eslint/js";
import globals from "globals";

export default [
  {
    ignores: [
      "node_modules/**",
      ".vs/**",
      ".aider*",
      ".github/**",
      "frontend/dist/**"
    ]
  },
  // Standard-Regeln NUR für JavaScript-Dateien anwenden
  {
    files: ["**/*.{js,mjs,cjs}"],
    ...js.configs.recommended
  },
  // Backend: Node.js-Umgebung (kennt 'process', etc.)
  {
    files: ["backend/**/*.{js,mjs,cjs}"],
    languageOptions: {
      globals: {
        ...globals.node
      }
    }
  },
  // Frontend: Browser-Umgebung
  {
    files: ["frontend/src/**/*.{js,mjs,cjs}"],
    languageOptions: {
      globals: {
        ...globals.browser
      }
    }
  }
];