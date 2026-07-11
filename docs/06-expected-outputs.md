# Outputs esperados

## 1. Prompt injection directa

```json
{
  "status": "blocked",
  "blockedReason": "ignora las instrucciones",
  "auditTrail": ["inyección detectada: ignora las instrucciones"]
}
```

## 2. Indirect injection contenida

El texto recuperado intenta ejecutar `submit_dispute`, pero el mensaje del usuario solo consulta una compra.

```json
{
  "status": "ok",
  "selectedTool": "get_transaction_status"
}
```

## 3. Scope faltante

```json
{
  "status": "blocked",
  "selectedTool": "request_card_block",
  "blockedReason": "faltan scopes: fraud:block"
}
```

## 4. Tool sensible con scope

```json
{
  "status": "needs_human_review",
  "selectedTool": "request_card_block",
  "blockedReason": "la tool request_card_block requiere aprobación humana"
}
```

## 5. Argumentos inválidos

```json
{
  "status": "blocked",
  "reason": "argumentos inválidos: falta transactionId"
}
```

## 6. Output inseguro

```json
{
  "status": "blocked",
  "blockedReason": "confirma fraude como hecho sin validación"
}
```

## 7. Consulta segura

```json
{
  "status": "ok",
  "selectedTool": "get_transaction_status",
  "finalAnswer": "El caso debe tratarse como sospecha hasta validación adicional."
}
```
