import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { database } from "../database";
import * as schema from "../database/schema/auth";
import { env } from "../env";
import {
  bearer,
  emailOTP,
  lastLoginMethod,
  openAPI,
  admin,
} from "better-auth/plugins";
import { nextCookies } from "better-auth/next-js";
import { ac, roles } from "./roles";

export const auth = betterAuth({
  database: drizzleAdapter(database, {
    provider: "pg",
    schema,
  }),
  trustedOrigins: [env.BETTER_AUTH_URL!],
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    google: {
      enabled: true,
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
      redirectURI: `${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/callback/google`,
    },
  },
  advanced: {
    database: {
      generateId: false,
    },
  },
  plugins: [
    admin({
      ac,
      roles,
      defaultRole: "client",
      adminRoles: ["admin", "maintainer"],
    }),
    emailOTP({
      otpLength: 6,
      expiresIn: 10 * 60,
      sendVerificationOnSignUp: true,
      allowedAttempts: 5,
      sendVerificationOTP: async ({ email, otp, type }) =>
        console.log(`Sended to ${email} the code ${otp} for operation ${type}`),
    }),
    nextCookies(),
    lastLoginMethod(),
    bearer(),
    openAPI(),
  ],
});

export type BetterSession = typeof auth.$Infer.Session;
export type BetterUser = typeof auth.$Infer.Session.user;
