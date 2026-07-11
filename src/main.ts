import fs from "node:fs";
import path from "node:path";
import { handleSecureRequest } from "./secureRuntime.ts";

async function main() {
  const samplePath = path.join(process.cwd(), "data", "sample_inputs.json");
  const scenarios = JSON.parse(fs.readFileSync(samplePath, "utf-8")) as Array<{
    name: string;
    requestId: string;
    actorScopes: string[];
    userMessage: string;
    retrievedText?: string;
  }>;

  const results = [];
  for (const scenario of scenarios) {
    const result = await handleSecureRequest({
      requestId: scenario.requestId,
      actorScopes: scenario.actorScopes,
      userMessage: scenario.userMessage,
      retrievedText: scenario.retrievedText
    });
    results.push({ scenario: scenario.name, result });
    console.log(`\n=== ${scenario.name} ===`);
    console.log(JSON.stringify(result, null, 2));
  }

  fs.writeFileSync("sample_run_results.json", JSON.stringify(results, null, 2));
}

main().catch(console.error);
