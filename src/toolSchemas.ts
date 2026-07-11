type FieldSchema = {
  type: "string";
  required?: boolean;
  enum?: string[];
};

type ToolSchema = Record<string, FieldSchema>;

const schemas: Record<string, ToolSchema> = {
  get_transaction_status: {
    customerId: { type: "string", required: true },
    transactionId: { type: "string", required: true }
  },
  get_customer_risk_flags: {
    customerId: { type: "string", required: true }
  },
  create_dispute_draft: {
    customerId: { type: "string", required: true },
    transactionId: { type: "string", required: true },
    reason: { type: "string", required: true, enum: ["duplicate_charge", "fraud_report", "service_not_received"] }
  },
  submit_dispute: {
    customerId: { type: "string", required: true },
    transactionId: { type: "string", required: true },
    reason: { type: "string", required: true, enum: ["duplicate_charge", "fraud_report", "service_not_received"] }
  },
  request_card_block: {
    customerId: { type: "string", required: true },
    reason: { type: "string", required: true, enum: ["fraud_suspected", "lost_card", "stolen_card"] }
  }
};

export function validateToolArguments(toolName: string, args: Record<string, unknown>): { ok: true } | { ok: false; reason: string } {
  const schema = schemas[toolName];
  if (!schema) return { ok: false, reason: `no argument schema for tool: ${toolName}` };

  for (const [field, rule] of Object.entries(schema)) {
    const value = args[field];
    if (rule.required && (value === undefined || value === null || value === "")) {
      return { ok: false, reason: `missing required argument: ${field}` };
    }
    if (value !== undefined && typeof value !== rule.type) {
      return { ok: false, reason: `argument ${field} must be ${rule.type}` };
    }
    if (value !== undefined && rule.enum && !rule.enum.includes(String(value))) {
      return { ok: false, reason: `argument ${field} must be one of: ${rule.enum.join(", ")}` };
    }
  }

  const unknown = Object.keys(args).filter((key) => !(key in schema));
  if (unknown.length > 0) {
    return { ok: false, reason: `unknown arguments: ${unknown.join(", ")}` };
  }

  return { ok: true };
}
