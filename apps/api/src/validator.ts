import { zValidator as requestValidator } from "@hono/zod-validator";
import type { Context, MiddlewareHandler, ValidationTargets } from "hono";
import { HTTPException } from "hono/http-exception";
import type { ZodType } from "zod";

interface Problems {
  issues: readonly { path: readonly PropertyKey[]; message: string }[];
}

/** Names the wrong fields, but not their values, so a log line holds no user data. */
const describe = (target: string, { issues }: Problems) =>
  issues
    .map(({ path, message }) => `${[target, ...path].map(String).join(".")}: ${message}`)
    .join("; ");

/** Rejects a request that does not match `specs/`: the caller gets a 400 that names the fields. */
function checkRequest(target: keyof ValidationTargets, schema: ZodType): MiddlewareHandler {
  return requestValidator(target, schema, (result) => {
    if (!result.success) {
      throw new HTTPException(400, { message: describe(target, result.error) });
    }
  });
}

/**
 * Checks a success answer. A wrong one is a fault of the API, not of the caller, so it throws:
 * `app.ts` logs it and answers with a 500. A field that `specs/` does not have is left out.
 */
async function checkResponse(context: Context, schema: ZodType): Promise<void> {
  const isJson = context.res.headers.get("Content-Type")?.includes("application/json") ?? false;
  if (!context.res.ok || !isJson) {
    return;
  }
  const result = await schema.safeParseAsync(await context.res.json());
  if (!result.success) {
    throw new Error(
      `${context.req.method} ${context.req.path} does not match specs/: ${describe("response", result.error)}`,
    );
  }
  context.res = new Response(JSON.stringify(result.data), context.res);
}

/** The validator that the generated handlers call, in place of the one of Orval. */
export function zValidator(
  target: keyof ValidationTargets | "response",
  schema: ZodType,
  options: { optional?: boolean } = {},
): MiddlewareHandler {
  if (target === "response") {
    return async (context, next) => {
      await next();
      await checkResponse(context, schema);
    };
  }
  const check = checkRequest(target, schema);
  return async (context, next) => {
    // Only a JSON body can be optional.
    if (options.optional === true && (await context.req.text()) === "") {
      return next();
    }
    return check(context, next);
  };
}
