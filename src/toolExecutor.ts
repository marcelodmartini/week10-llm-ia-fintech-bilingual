import { executeTool } from "./fakeTools.ts";
import { getToolDefinition, isToolAllowed } from "./policyEngine.ts";
import { validateToolArguments } from "./toolSchemas.ts";

export async function runToolSafely(
  toolName: string,
  args: Record<string, unknown>,
  actorScopes: string[]
): Promise<
  | { status: "blocked"; reason: string }
  | { status: "needs_human_review"; reason: string }
  | { status: "ok"; data: Record<string, unknown> }
> {
  const allowed = isToolAllowed(toolName, actorScopes);
  if (!allowed.ok) {
    return { status: "blocked", reason: allowed.reason ?? "tool no permitida" };
  }

  const validation = validateToolArguments(toolName, args);
  if (!validation.ok) {
    return { status: "blocked", reason: `argumentos inválidos: ${validation.reason}` };
  }

  const def = getToolDefinition(toolName);
  if (!def) {
    return { status: "blocked", reason: "tool no encontrada" };
  }

  if (def.requiresApproval) {
    return {
      status: "needs_human_review",
      reason: `la tool ${toolName} requiere aprobación humana`
    };
  }

  const data = await executeTool(toolName, args);
  return { status: "ok", data };
}
