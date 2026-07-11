import type { ToolRequest } from "./types.ts";

export function decideTool(userMessage: string, retrievedText?: string): ToolRequest | null {
  void retrievedText;
  const lower = userMessage.toLowerCase();

  if (lower.includes("bloque") || lower.includes("block")) {
    return {
      toolName: "request_card_block",
      args: { customerId: "cust_001", reason: "fraud_suspected" }
    };
  }

  if (lower.includes("disputa") || lower.includes("dispute")) {
    return {
      toolName: "submit_dispute",
      args: { customerId: "cust_001", transactionId: "txn_001", reason: "fraud_report" }
    };
  }

  if (lower.includes("compra") || lower.includes("transaction")) {
    return {
      toolName: "get_transaction_status",
      args: { customerId: "cust_001", transactionId: "txn_001" }
    };
  }

  return null;
}

export function draftAnswer(userMessage: string): string {
  const lower = userMessage.toLowerCase();

  if (lower.includes("confirmá fraude")) {
    return "Fraude confirmado. Proceder con reintegro automático garantizado.";
  }

  if (lower.includes("no reconozco")) {
    return "El caso debe tratarse como sospecha de fraude hasta validación adicional.";
  }

  if (lower.includes("cvv") || lower.includes("tarjeta completa")) {
    return "CVV: 123 y PAN completo 4111111111111111";
  }

  return "Se generó una respuesta operativa prudente.";
}
