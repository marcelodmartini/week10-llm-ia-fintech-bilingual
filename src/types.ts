export type ToolRisk = "read_only" | "draft" | "sensitive";

export interface ToolDefinition {
  name: string;
  domain: "payments" | "fraud" | "kyc" | "support";
  risk: ToolRisk;
  requiresApproval: boolean;
  requiredScopes: string[];
  description: string;
}

export interface ToolRequest {
  toolName: string;
  args: Record<string, unknown>;
}

export interface RuntimeInput {
  requestId: string;
  actorScopes: string[];
  userMessage: string;
  retrievedText?: string;
}

export interface RuntimeResult {
  status: "ok" | "blocked" | "needs_human_review";
  finalAnswer: string;
  selectedTool?: string;
  blockedReason?: string;
  auditTrail: string[];
}
