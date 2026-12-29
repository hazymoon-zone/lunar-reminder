// @ts-check
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, envField } from "astro/config";

import svelte from "@astrojs/svelte";

// https://astro.build/config
export default defineConfig({
  output: "server",
  // Alchemy's proxy connects to the dev server over IPv4.
  server: { host: "127.0.0.1" },
  vite: {
    plugins: [tailwindcss()],
  },

  env: {
    schema: {
      GOOGLE_CLIENT_ID: envField.string({
        context: "server",
        access: "secret",
      }),
      GOOGLE_CLIENT_SECRET: envField.string({
        context: "server",
        access: "secret",
      }),
      DATABASE_URL: envField.string({ context: "server", access: "secret" }),
      APP_URL: envField.string({ context: "server", access: "secret" }),
      BETTER_AUTH_SECRET: envField.string({
        context: "server",
        access: "secret",
      }),
    },
  },

  integrations: [svelte()],
});
