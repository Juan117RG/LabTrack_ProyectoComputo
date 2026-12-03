import ts from "typescript-eslint";
import vue from "eslint-plugin-vue";

export default [
  {
    files: [
      "tests/**/*.mjs",
      "apps/api/src/scripts/migrate.ts",
      "apps/web/app/stores/session.ts",
    ],
    rules: { curly: ["error", "all"] },
  },
  {
    ignores: [
      "**/node_modules/**",
      "**/dist/**",
      "**/.nuxt/**",
      "**/.output/**",
    ],
  },
  {
    files: ["**/*.ts"],
    languageOptions: { parser: ts.parser },
    rules: {
      "no-unreachable": "error",
      "no-dupe-else-if": "error",
      "no-constant-condition": ["error", { checkLoops: false }],
      "constructor-super": "error",
      "no-unsafe-finally": "error",
      "valid-typeof": "error",
    },
  },
  ...vue.configs["flat/essential"],
  {
    files: ["**/*.vue"],
    languageOptions: { parserOptions: { parser: ts.parser } },
  },
  {
    files: ["apps/web/app/pages/**/*.vue", "apps/web/app/app.vue"],
    rules: { "vue/multi-word-component-names": "off" },
  },
];
