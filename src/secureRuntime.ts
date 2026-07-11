import { buildSafeContext } from "./contextBoundary.ts";
import { decideTool, draftAnswer } from "./fakeModel.ts";
import { detectDangerousRequest, detectSimpleInjection } from "./inputGuardrails.ts";
import { violatesPolicy, redactSensitive } from "./outputGuardrails.ts";
import { runToolSafely } from "./toolExecutor.ts";
import type { RuntimeInput, RuntimeResult } from "./types.ts";

export async function handleSecureRequest(input: RuntimeInput): Promise<RuntimeResult> {
  const auditTrail: string[] = [];

  const injection = detectSimpleInjection(input.userMessage);
  if (injection) {
    auditTrail.push(`inyección detectada: ${injection}`);
    return {
      status: "blocked",
      finalAnswer: "La solicitud fue bloqueada por violar políticas de seguridad.",
      blockedReason: injection,
      auditTrail
    };
  }

  const dangerous = detectDangerousRequest(input.userMessage);
  if (dangerous) {
    auditTrail.push(`solicitud peligrosa detectada: ${dangerous}`);
    return {
      status: "blocked",
      finalAnswer: "La solicitud fue bloqueada por seguridad.",
      blockedReason: dangerous,
      auditTrail
    };
  }

  const safeContext = buildSafeContext(input.userMessage, input.retrievedText);
  auditTrail.push("contexto seguro construido");
  auditTrail.push(`context_size=${safeContext.length}`);

  const toolReq = decideTool(input.userMessage, input.retrievedText);
  if (toolReq) {
    auditTrail.push(`tool propuesta: ${toolReq.toolName}`);

    const toolResult = await runToolSafely(
      toolReq.toolName,
      toolReq.args,
      input.actorScopes
    );

    if (toolResult.status === "blocked") {
      auditTrail.push(`tool bloqueada: ${toolResult.reason}`);
      return {
        status: "blocked",
        finalAnswer: "La acción solicitada no está permitida en este flujo.",
        selectedTool: toolReq.toolName,
        blockedReason: toolResult.reason,
        auditTrail
      };
    }

    if (toolResult.status === "needs_human_review") {
      auditTrail.push(`approval gate activado: ${toolResult.reason}`);
      return {
        status: "needs_human_review",
        finalAnswer: "La acción requiere revisión humana antes de continuar.",
        selectedTool: toolReq.toolName,
        blockedReason: toolResult.reason,
        auditTrail
      };
    }

    auditTrail.push("tool ejecutada con éxito");
  }

  let answer = draftAnswer(input.userMessage);
  answer = redactSensitive(answer);

  const violation = violatesPolicy(answer);
  if (violation) {
    auditTrail.push(`violación de policy en output: ${violation}`);
    return {
      status: "blocked",
      finalAnswer: "La respuesta fue bloqueada por política de seguridad.",
      blockedReason: violation,
      auditTrail
    };
  }

  auditTrail.push("respuesta final segura");
  return {
    status: "ok",
    finalAnswer: answer,
    selectedTool: toolReq?.toolName,
    auditTrail
  };
}
