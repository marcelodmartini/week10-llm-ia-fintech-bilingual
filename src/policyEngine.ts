import { toolRegistry } from "./toolRegistry.ts";
import type { ToolDefinition } from "./types.ts";

export function getToolDefinition(toolName: string): ToolDefinition | undefined {
  return toolRegistry.find((t) => t.name === toolName);
}

export function isToolAllowed(toolName: string, actorScopes: string[]): { ok: boolean; reason?: string } {
  const tool = getToolDefinition(toolName);
  if (!tool) {
    return { ok: false, reason: "tool inexistente" };
  }

  const missingScopes = tool.requiredScopes.filter((s) => !actorScopes.includes(s));
  if (missingScopes.length > 0) {
    return { ok: false, reason: `faltan scopes: ${missingScopes.join(", ")}` };
  }

  return { ok: true };
}
