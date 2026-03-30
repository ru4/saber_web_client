import js from "@eslint/js";
import pluginVue from "eslint-plugin-vue";
import skipFormatting from "@vue/eslint-config-prettier/skip-formatting";
import globals from "globals"; // 1. Import globals

export default [
    {
        ignores: ["**/dist/**", "src-tauri/**", "node_modules/**"],
    },
    js.configs.recommended,
    ...pluginVue.configs["flat/essential"],
    {
        files: ["**/*.vue", "**/*.js"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            // 2. Tell ESLint to allow browser globals like window and console
            globals: {
                ...globals.browser,
                ...globals.node,
            },
        },
        rules: {
            "vue/multi-word-component-names": "off",
            "no-undef": "error",
        },
    },
    skipFormatting,
];