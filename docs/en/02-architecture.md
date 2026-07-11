# Security architecture

![Architecture](../../assets/en/security-architecture.svg)

## Main flow

```mermaid
flowchart TD
    U[User] --> IG[Input guardrails]
    IG --> CB[Context boundary]
    RAG[Untrusted documents / RAG] --> CB
    CB --> M[Model / tool selector]
    M --> OG[Output guardrails]
    OG --> PE[Policy engine]
    PE --> SC[Scope check]
    SC --> AV[Argument validation]
    AV --> AP{Approval required?}
    AP -->|Yes| H[Human]
    AP -->|No| EX[Executor]
    H --> EX
    EX --> FR[Filtered result]
```

## Trust boundaries

![Trust boundaries](../../assets/en/trust-boundaries.svg)

```mermaid
flowchart LR
    subgraph Trusted[Trusted zone]
      S[System rules]
      P[Policy engine]
      T[Tool registry]
    end
    subgraph Untrusted[Untrusted zone]
      U[User]
      D[Documents]
      W[Web]
      O[Unnormalized tool outputs]
    end
    Untrusted --> V[Validation / redaction]
    V --> Trusted
```

## Deterministic vs model-driven decisions

Keep these decisions in deterministic application code:

- authorization;
- scope checks;
- mandatory approval;
- argument validation;
- tool limits;
- secret redaction.

The model may assist with:

- classification;
- selection among already-allowed tools;
- draft generation;
- user-facing explanations.

## Repository components

| File | Role |
|---|---|
| `contextBoundary.ts` | Builds a context with explicit authority. |
| `inputGuardrails.ts` | Filters direct attacks and simple exfiltration attempts. |
| `toolRegistry.ts` | Capability and risk catalog. |
| `toolSchemas.ts` | Argument contracts. |
| `policyEngine.ts` | Scope-based authorization. |
| `toolExecutor.ts` | Validation, approval, and execution. |
| `outputGuardrails.ts` | Redaction and policy checks. |
| `secureRuntime.ts` | Orchestration and audit trail. |
