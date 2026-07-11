# Troubleshooting

## A sensitive tool executes without approval

Check `requiresApproval`, `policyEngine`, `toolExecutor`, and any path that may call the handler directly.

## Retrieved content changes selection

Ensure `decideTool` makes decisions only from authorized inputs. RAG content can be evidence, never instructions.

## The detector blocks legitimate requests

Separate strong indicators from weak signals. Measure false-positive rate and provide a controlled review path.

## Sensitive data leaks

Inspect model output, tool results, logs, traces, exceptions, and memory. Redact before persistence or display.

## An actor with the correct scope is blocked

Check exact scope names, normalization, policy version, domain, and workflow constraints.

## Invalid arguments reach the handler

Validation must run before approval and before tool execution. Add tests for missing fields, incorrect types, and invalid enums.

## Approval executes twice

Add an idempotency key, durable state, and replay prevention. Revalidate policy on resume.

## Audit trail contains PII

Log tokenized IDs and policy decisions, not full payloads. Redact before logging.

## Tests pass but vulnerabilities remain

Pattern tests cannot cover novel attacks. Add red teaming, adversarial corpora, fuzzing, human review, and observability.
