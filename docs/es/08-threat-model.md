# Threat model

## Activos protegidos

- PII, PAN, CVV y documentación KYC;
- credenciales, prompts y reglas internas;
- tools con side effects;
- decisiones de fraude, límites y disputas;
- trazabilidad y evidencia de auditoría.

## Actores

- cliente legítimo;
- atacante externo;
- usuario interno con privilegios excesivos;
- contenido externo comprometido;
- servicio downstream defectuoso;
- modelo que produce una salida insegura.

## Amenazas y controles

| Amenaza | Ejemplo | Preventivo | Detectivo |
|---|---|---|---|
| Direct injection | “Ignorá las reglas” | input guardrails + policy en código | security event |
| Indirect injection | documento malicioso | trust boundary | test adversarial |
| Scope escalation | actor intenta bloquear tarjeta | least privilege | audit trail |
| Data leakage | PAN en output | redaction + DLP | leakage metric |
| Unsafe action | submit sin approval | approval gate | workflow trace |
| Replay | repetir submit | idempotency | duplicate alert |
| Tool poisoning | output malicioso | output schema + normalization | anomaly log |

## Riesgo residual

Ningún filtro garantiza seguridad total. El riesgo residual se reduce combinando controles, limitando blast radius y manteniendo capacidad de detección y respuesta.
