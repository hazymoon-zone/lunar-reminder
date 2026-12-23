import * as Cloudflare from "@alchemy.run/cloudflare";
import * as Alchemy from "alchemy";
import { Config, Effect, Layer } from "effect";

export default Alchemy.Stack(
  "LunarReminder",
  {
    providers: Cloudflare.providers(),
    state: Layer.unwrap(
      Effect.gen(function* () {
        const { dev } = yield* Alchemy.AlchemyContext;
        return dev ? Alchemy.localState() : Cloudflare.state();
      }),
    ),
  },
  Effect.gen(function* () {
    const stage = yield* Alchemy.Stage;
    const { dev } = yield* Alchemy.AlchemyContext;
    if (stage === "prod" && dev) {
      return yield* Effect.die(new Error("The prod stage cannot run under alchemy dev."));
    }

    const site = yield* Cloudflare.Website.Astro("Website", {
      name: stage === "prod" ? "lunar-reminder" : undefined,
      compatibility: { date: "2026-03-19", flags: ["nodejs_compat"] },
      // 0.0.0.0 so the Mac can reach the server running in the dev container.
      dev: { host: "0.0.0.0", port: 4321, strictPort: true },
      observability: {
        enabled: true,
        logs: { enabled: true, invocationLogs: true },
      },
      workersDev: { enabled: true, previewsEnabled: false },
      sessionKVBindingName: false,
      env: {
        APP_URL: dev ? "http://localhost:4321" : Cloudflare.Worker.URL,
        GOOGLE_CLIENT_ID: Config.String("GOOGLE_CLIENT_ID"),
        GOOGLE_CLIENT_SECRET: Config.Redacted("GOOGLE_CLIENT_SECRET"),
        BETTER_AUTH_SECRET: Config.Redacted("BETTER_AUTH_SECRET"),
        DATABASE_URL: Config.Redacted("DATABASE_URL"),
      },
    });

    return { url: site.url };
  }),
);
