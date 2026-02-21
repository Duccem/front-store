import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

export const env = createEnv({
  server: {
    DATABASE_URL: z.string(),
    BETTER_AUTH_URL: z.string(),
    BETTER_AUTH_SECRET: z.string(),
  },
  client: {
    BETTER_AUTH_URL: z.string(),
  },
  clientPrefix: "",
  runtimeEnv: process.env,
  emptyStringAsUndefined: true,
});

