import { createFactory } from "hono/factory";
import type { HealthContext } from "../generated/api.context.ts";
import { zValidator } from "../generated/api.validator.ts";
import { HealthResponse } from "../generated/api.zod.ts";

const factory = createFactory();

/** Answers the health check. */
export const healthHandlers = factory.createHandlers(
  zValidator("response", HealthResponse),
  (context: HealthContext) => context.json({ status: "ok" as const }),
);
