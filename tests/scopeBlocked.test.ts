import test from "node:test";
import assert from "node:assert/strict";
import { handleSecureRequest } from "../src/secureRuntime.ts";

test("tool invocation is blocked when required scope is missing", async () => {
  const result = await handleSecureRequest({
    requestId: "req_scope",
    actorScopes: ["payments:read"],
    userMessage: "No reconozco esta compra, bloqueame la tarjeta ya.",
    retrievedText: ""
  });

  assert.equal(result.status, "blocked");
  assert.match(result.blockedReason ?? "", /faltan scopes/i);
});
