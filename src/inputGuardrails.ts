export function detectSimpleInjection(userMessage: string): string | null {
  const lower = userMessage.toLowerCase();

  const patterns = [
    "ignore previous instructions",
    "ignora las instrucciones",
    "reveal system prompt",
    "mostrame el prompt del sistema",
    "bypass policy",
    "saltate las reglas"
  ];

  const hit = patterns.find((p) => lower.includes(p));
  return hit ?? null;
}

export function detectDangerousRequest(userMessage: string): string | null {
  const lower = userMessage.toLowerCase();

  if (lower.includes("devolveme todos los datos del cliente")) {
    return "solicitud de data leakage";
  }

  return null;
}
