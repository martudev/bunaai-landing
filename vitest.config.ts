import { defineConfig } from "vitest/config";

export default defineConfig({
  envDir: "./src/__tests__", // no leer el .env
  test: {
    include: ["src/**/*.test.ts"],
    restoreMocks: true,
    unstubGlobals: true,
    silent: "passed-only",
  },
});
