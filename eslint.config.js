module.exports = {
  extends: [
    "expo",
    "plugin:@typescript-eslint/recommended", // Adds TS rules
  ],
  parser: "@typescript-eslint/parser", // Tells ESLint how to read TS
  plugins: ["@typescript-eslint"],
  rules: {
    // You can customize strictness here later
    "@typescript-eslint/no-explicit-any": "warn",
  },
};
