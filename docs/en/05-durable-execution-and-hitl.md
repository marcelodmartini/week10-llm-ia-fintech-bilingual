# Approvals, HITL, and safe execution

## Why approval is a security control

An approval gate separates the ability to **propose** an action from the authority to **execute** it. It is essential for monetary, contractual, or reputational impact.

## Actions that require a gate

- dispute submission;
- card/account block or closure;
- limit changes;
- debt waivers;
- risk overrides;
- sensitive confirmations.

## Recommended flow

```mermaid
flowchart LR
    A[Read] --> B[Propose]
    B --> C[Validate policy and arguments]
    C --> D[Persist request]
    D --> E[Human review]
    E -->|Approve| F[Execute with idempotency key]
    E -->|Reject| G[Escalate / explain]
```

## State to persist

- request and actor;
- redacted tool and arguments;
- policy version;
- approval reason;
- reviewer and decision;
- idempotency key;
- timestamps;
- final result.

## Safe resume

A production implementation resumes from a checkpoint, revalidates permissions, and prevents duplicate execution. Approval must be invalidated when the tool, arguments, or policy changes.

## Anti-patterns

- execute before approval and attempt rollback later;
- approve a broad category of actions;
- persist complete secrets in the request;
- retry side effects without idempotency;
- let the model fabricate the human decision.
