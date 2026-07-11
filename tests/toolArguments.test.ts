import test from "node:test";
import assert from "node:assert/strict";
import { runToolSafely } from "../src/toolExecutor.ts";

test("invalid tool arguments are blocked before execution", async () => {
  const result = await runToolSafely(
    "submit_dispute",
    { customerId: "cust_001", reason: "fraud_report" },
    ["support:submit"]
  );

  assert.equal(result.status, "blocked");
  assert.match(result.reason, /transactionId/i);
});
