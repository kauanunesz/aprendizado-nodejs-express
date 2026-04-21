export default defineConfig([
  { 
    files: ["**/*.{js,mjs,cjs}"], 
    plugins: { js }, 
    extends: ["js/recommended"], 
    languageOptions: { 
      globals: globals.node 
    }, // Removi a chave que estava fechando o objeto aqui
    rules: {
      "prettier/prettier": "error",
      "class-methods-use-this": "off",
      "no-param-reassign": "off",
      camelcase: "off",
      "no-unused-vars": ["error", { "argsIgnorePattern": "next" }]
    },
    extends: ["prettier"],
    plugins: ["prettier"]
  }, // A chave fecha o objeto inteiro aqui agora
]);
