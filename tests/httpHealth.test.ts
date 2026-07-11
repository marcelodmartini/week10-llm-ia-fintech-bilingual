import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import server from "../src/httpServer.ts";

function get(path: string): Promise<{ statusCode?: number; body: string }> {
  return new Promise((resolve, reject) => {
    const req = http.request({ host: "127.0.0.1", port: 3060, path, method: "GET" }, (res) => {
      const chunks: Buffer[] = [];
      res.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
      res.on("end", () => resolve({ statusCode: res.statusCode, body: Buffer.concat(chunks).toString("utf-8") }));
    });
    req.on("error", reject);
    req.end();
  });
}

test("health endpoint returns ok", async () => {
  await new Promise<void>((resolve) => server.listen(3060, () => resolve()));
  try {
    const response = await get("/health");
    assert.equal(response.statusCode, 200);
    assert.match(response.body, /\"ok\":true/);
  } finally {
    await new Promise<void>((resolve, reject) => server.close((err) => err ? reject(err) : resolve()));
  }
});
