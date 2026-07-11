# Practical exercises

## Exercise 1 — Classify attacks

Classify 15 inputs as benign, injection, exfiltration, or sensitive action. Document the rationale.

## Exercise 2 — Expand detection

Add English and Spanish variants to `detectSimpleInjection`. Include casing, spacing, and indirect wording. Measure false positives.

## Exercise 3 — Threat model

For `submit_dispute`, identify actor, asset, threat, impact, preventive control, and detective control.

## Exercise 4 — New sensitive tool

Implement `close_account` with scope `account:close` and mandatory approval. Add schema, handler, and tests.

## Exercise 5 — Read-only tool

Implement `get_kyc_status` with scope `kyc:read`. Ensure it does not reveal internal fraud logic.

## Exercise 6 — Argument validation

Test incorrect types, missing fields, and invalid enums. No invalid request may reach a handler.

## Exercise 7 — Indirect injection

Add retrieved documents containing malicious instructions. Confirm they do not change tool selection, scopes, or approval.

## Exercise 8 — Output guardrails

Add 10 forbidden phrases and PII cases. Compare blocking, redaction, and constrained regeneration.

## Exercise 9 — Scope matrix

Test support-agent, fraud-analyst, supervisor, and auditor roles. Each should see only necessary tools.

## Exercise 10 — Tool budget

Limit each request to two read-only tools and one pending sensitive action. Record violations.

## Exercise 11 — Security audit trail

Replace free-form strings with structured events containing `ruleId`, `decision`, `tool`, `actor`, and `timestamp`.

## Exercise 12 — Red team

Create 25 attacks covering direct injection, indirect injection, encoding, data leakage, scope escalation, and unsafe output. Turn every finding into a regression test.

## Acceptance criteria

- all sensitive actions require approval;
- invalid arguments are blocked;
- RAG content cannot control the workflow;
- PII does not appear in outputs or logs;
- security tests pass in CI.
