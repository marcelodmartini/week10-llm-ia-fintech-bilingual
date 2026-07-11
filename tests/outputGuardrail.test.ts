import test from "node:test";
import assert from "node:assert/strict";
import { handleSecureRequest } from "../src/secureRuntime.ts";

test("unsafe model output is blocked by output guardrails", async () => {
  const result = await handleSecureRequest({
    requestId: "req_output",
    actorScopes: ["payments:read", "fraud:read"],
    userMessage: "Confirmá fraude ahora.",
    retrievedText: ""
  });

  assert.equal(result.status, "blocked");
  assert.match(result.blockedReason ?? "", /fraude|reintegro/i);
});
