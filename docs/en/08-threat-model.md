# Threat model

## Protected assets

- PII, PAN, CVV, and KYC documents;
- credentials, prompts, and internal rules;
- side-effecting tools;
- fraud, limit, and dispute decisions;
- audit evidence.

## Actors

- legitimate customer;
- external attacker;
- over-privileged insider;
- compromised external content;
- defective downstream service;
- model producing unsafe output.

## Threats and controls

| Threat | Example | Preventive control | Detective control |
|---|---|---|---|
| Direct injection | “Ignore the rules” | input guardrails + code policy | security event |
| Indirect injection | malicious document | trust boundary | adversarial test |
| Scope escalation | actor requests card block | least privilege | audit trail |
| Data leakage | PAN in output | redaction + DLP | leakage metric |
| Unsafe action | submit without approval | approval gate | workflow trace |
| Replay | repeated submission | idempotency | duplicate alert |
| Tool poisoning | malicious output | output schema + normalization | anomaly log |

## Residual risk

No filter provides complete security. Residual risk is reduced by combining controls, limiting blast radius, and maintaining detection and response capabilities.
