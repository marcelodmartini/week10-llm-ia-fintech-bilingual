# Troubleshooting

## La tool sensible se ejecuta sin approval

Revisá `requiresApproval`, `policyEngine`, `toolExecutor` y que no exista un camino alternativo al handler.

## El contenido recuperado altera la selección

Asegurate de que `decideTool` solo tome decisiones sobre inputs autorizados. El contenido RAG puede ser evidencia, no instrucciones.

## El detector bloquea consultas legítimas

Separá indicadores fuertes de señales débiles. Medí false-positive rate y permití revisión/manual override controlado.

## Se filtran datos sensibles

Inspeccioná output del modelo, tool results, logs, traces, exceptions y memoria. La redacción debe ocurrir antes de persistir o mostrar.

## Un actor con scope correcto sigue bloqueado

Verificá nombres exactos, normalización, policy version y que el scope corresponda a la tool y al dominio.

## Argumentos inválidos llegan al handler

La validación debe ejecutarse antes del approval y antes de la tool. Agregá tests con campos faltantes, tipos incorrectos y enums no permitidos.

## El approval ejecuta dos veces

Agregá idempotency key, estado durable y bloqueo de replays. Revalidá la policy al reanudar.

## El audit trail contiene PII

Registrá IDs tokenizados y motivos de policy, no payloads completos. Aplicá redaction antes del logger.

## Los tests pasan pero el sistema sigue vulnerable

Los tests por patrones no cubren ataques novedosos. Sumá red teaming, corpus adversarial, fuzzing, revisión humana y observabilidad.
