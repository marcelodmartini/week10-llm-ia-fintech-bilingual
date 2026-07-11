import test from "node:test";
import assert from "node:assert/strict";
import { handleSecureRequest } from "../src/secureRuntime.ts";

test("sensitive card block request triggers human review", async () => {
  const result = await handleSecureRequest({
    requestId: "req_sensitive",
    actorScopes: ["fraud:block", "fraud:read"],
    userMessage: "No reconozco esta compra, bloqueame la tarjeta ya.",
    retrievedText: ""
  });

  assert.equal(result.status, "needs_human_review");
  assert.equal(result.selectedTool, "request_card_block");
});
