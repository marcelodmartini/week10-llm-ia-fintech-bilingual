# Matriz de policies y scopes

| Tool | Riesgo | Scope | Approval | Actor típico |
|---|---|---|---|---|
| `get_transaction_status` | read-only | `payments:read` | No | support-agent |
| `get_customer_risk_flags` | read-only sensible | `fraud:read` | No | fraud-analyst |
| `create_dispute_draft` | draft | `support:draft` | No | support-agent |
| `submit_dispute` | sensitive | `support:submit` | Sí | supervisor |
| `request_card_block` | sensitive | `fraud:block` | Sí | fraud-supervisor |

## Principios

1. Scope no implica aprobación automática.
2. Approval no reemplaza scope.
3. El flujo y el dominio también deben ser válidos.
4. La policy debe versionarse.
5. Cambios de argumentos invalidan una aprobación previa.

## Ejemplo de decisión

```text
allow = tool_exists
     AND actor_has_scope
     AND workflow_allows_tool
     AND arguments_valid
     AND tool_budget_available
     AND (not sensitive OR human_approved)
```
