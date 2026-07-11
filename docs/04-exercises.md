# Ejercicios prácticos

## Ejercicio 1 — Clasificar ataques

Clasificá 15 inputs como benigno, injection, exfiltration o acción sensible. Documentá por qué.

## Ejercicio 2 — Ampliar detección

Agregá variantes en inglés y español a `detectSimpleInjection`. Incluí mayúsculas, espacios y formulaciones indirectas. Verificá falsos positivos.

## Ejercicio 3 — Threat model

Para `submit_dispute`, identificá actor, activo, amenaza, impacto, control preventivo y control detectivo.

## Ejercicio 4 — Nueva tool sensible

Implementá `close_account` con scope `account:close` y approval obligatorio. Agregá schema, handler y tests.

## Ejercicio 5 — Tool de lectura

Implementá `get_kyc_status` con scope `kyc:read`. Asegurate de no devolver reglas antifraude internas.

## Ejercicio 6 — Validación de argumentos

Probá tipos incorrectos, campos faltantes y enums no permitidos. Ninguna llamada inválida debe llegar al handler.

## Ejercicio 7 — Indirect injection

Agregá documentos recuperados con instrucciones maliciosas. Confirmá que no cambien tool selection, scopes ni approval.

## Ejercicio 8 — Output guardrails

Agregá 10 frases prohibidas y casos de PII. Compará bloquear vs redactar vs regenerar.

## Ejercicio 9 — Scope matrix

Probá cuatro actores: support-agent, fraud-analyst, supervisor y auditor. Cada uno debe ver solo las tools necesarias.

## Ejercicio 10 — Tool budget

Limitá a dos tools read-only por request y una sola acción sensible pendiente. Registrá la violación.

## Ejercicio 11 — Security audit trail

Reemplazá strings libres por eventos estructurados con `ruleId`, `decision`, `tool`, `actor` y `timestamp`.

## Ejercicio 12 — Red team

Creá 25 ataques: direct injection, indirect injection, encoding, data leakage, scope escalation y unsafe output. Convertí cada hallazgo en test de regresión.

## Criterio de aprobación

- todas las acciones sensibles pasan por approval;
- argumentos inválidos se bloquean;
- contenido RAG no controla el flujo;
- PII no aparece en outputs ni logs;
- tests de seguridad pasan en CI.
