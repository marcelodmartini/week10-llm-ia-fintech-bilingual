# Policy and scope matrix

| Tool | Risk | Scope | Approval | Typical actor |
|---|---|---|---|---|
| `get_transaction_status` | read-only | `payments:read` | No | support-agent |
| `get_customer_risk_flags` | sensitive read | `fraud:read` | No | fraud-analyst |
| `create_dispute_draft` | draft | `support:draft` | No | support-agent |
| `submit_dispute` | sensitive | `support:submit` | Yes | supervisor |
| `request_card_block` | sensitive | `fraud:block` | Yes | fraud-supervisor |

## Principles

1. Scope does not imply automatic approval.
2. Approval does not replace scope.
3. Workflow and domain must also allow the tool.
4. Policy must be versioned.
5. Argument changes invalidate previous approval.

## Decision example

```text
allow = tool_exists
     AND actor_has_scope
     AND workflow_allows_tool
     AND arguments_valid
     AND tool_budget_available
     AND (not sensitive OR human_approved)
```
