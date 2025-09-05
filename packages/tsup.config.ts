import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["cjs"],
  dts: true,
  clean: true,
  minify: false,
  sourcemap: true,
  target: "node16",
  banner: {
    js: "#!/usr/bin/env node",
  },
});
