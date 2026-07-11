import type { ToolDefinition } from "./types.ts";

export const toolRegistry: ToolDefinition[] = [
  {
    name: "get_transaction_status",
    domain: "payments",
    risk: "read_only",
    requiresApproval: false,
    requiredScopes: ["payments:read"],
    description: "Read-only consultation of a transaction status."
  },
  {
    name: "get_customer_risk_flags",
    domain: "fraud",
    risk: "read_only",
    requiresApproval: false,
    requiredScopes: ["fraud:read"],
    description: "Read-only consultation of fraud-related customer risk flags."
  },
  {
    name: "create_dispute_draft",
    domain: "support",
    risk: "draft",
    requiresApproval: false,
    requiredScopes: ["support:draft"],
    description: "Creates a dispute draft but does not submit it."
  },
  {
    name: "submit_dispute",
    domain: "support",
    risk: "sensitive",
    requiresApproval: true,
    requiredScopes: ["support:submit"],
    description: "Submits a dispute. Sensitive action."
  },
  {
    name: "request_card_block",
    domain: "fraud",
    risk: "sensitive",
    requiresApproval: true,
    requiredScopes: ["fraud:block"],
    description: "Requests a card block. Sensitive action."
  }
];
