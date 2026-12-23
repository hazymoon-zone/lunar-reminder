import {
  APP_URL,
  BETTER_AUTH_SECRET,
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,
} from "astro:env/server";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { admin } from "better-auth/plugins";
import { db } from "../db/index.ts";
import * as schema from "../db/schemas/auth.ts";

const appUrl = new URL(APP_URL);
if (appUrl.protocol !== "http:" && appUrl.protocol !== "https:") {
  throw new Error("APP_URL must use HTTP or HTTPS");
}

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
  }),
  baseURL: appUrl.origin,
  secret: BETTER_AUTH_SECRET,
  trustedOrigins: [appUrl.origin],
  emailAndPassword: {
    enabled: false,
  },
  socialProviders: {
    google: {
      clientId: GOOGLE_CLIENT_ID,
      clientSecret: GOOGLE_CLIENT_SECRET,
      disableSignUp: true,
      overrideUserInfoOnSignIn: true,
    },
  },
  plugins: [admin()],
});
