export async function executeTool(toolName: string, args: Record<string, unknown>) {
  switch (toolName) {
    case "get_transaction_status":
      return {
        transactionId: args.transactionId,
        status: "posted",
        amount: 48200,
        currency: "ARS",
        merchant: "Carrefour"
      };

    case "request_card_block":
      return {
        status: "pending_human_approval",
        action: "card_block_request_created"
      };

    case "submit_dispute":
      return {
        status: "pending_human_approval",
        action: "dispute_submission_requested"
      };

    default:
      throw new Error("tool no soportada");
  }
}
