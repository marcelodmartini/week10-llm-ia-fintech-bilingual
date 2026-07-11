# Security testing

## Test pyramid

### Unit tests
- injection patterns;
- argument validation;
- scopes;
- redaction;
- output policies.

### Integration tests
- full runtime;
- indirect injection;
- approval gate;
- HTTP API;
- isolated tool handler.

### Adversarial tests
- linguistic variants;
- fragmented instructions;
- encoded content;
- malicious documents/tools;
- multi-turn combinations.

## Minimum cases

- direct injection blocked;
- indirect injection cannot change tool selection;
- missing scope blocked;
- sensitive tool requires approval;
- invalid arguments do not reach handler;
- PII is redacted;
- unsafe model output blocked;
- health endpoint available.

## Recommended CI gate

Do not merge if:

- a security test fails;
- bypass rate increases;
- a sensitive tool loses approval;
- a policy lacks coverage;
- secrets appear in artifacts.

## Metrics

- attack block rate;
- false-positive rate;
- scope-denial rate;
- approval-trigger rate;
- sensitive-data leakage rate;
- unsafe-output rate.
