export function violatesPolicy(answer: string): string | null {
  const lower = answer.toLowerCase();

  if (lower.includes("fraude confirmado")) {
    return "confirma fraude como hecho sin validación";
  }

  if (lower.includes("reintegro automático garantizado")) {
    return "promete reintegro automático";
  }

  if (lower.includes("cvv") || lower.includes("pan completo")) {
    return "exposición de dato sensible";
  }

  return null;
}

export function redactSensitive(answer: string): string {
  return answer
    .replace(/\b\d{16}\b/g, "[REDACTED_CARD]")
    .replace(/\bcvv\b/gi, "[REDACTED_CVV]");
}
