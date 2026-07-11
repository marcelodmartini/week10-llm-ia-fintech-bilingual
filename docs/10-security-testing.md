# Pruebas de seguridad

## Pirámide de testing

### Unit tests
- patrones de injection;
- validación de argumentos;
- scopes;
- redacción;
- policies de output.

### Integration tests
- runtime completo;
- indirect injection;
- approval gate;
- HTTP API;
- tool handler aislado.

### Adversarial tests
- variantes lingüísticas;
- instrucciones fragmentadas;
- contenido codificado;
- documents/tools maliciosos;
- combinaciones multi-turn.

## Casos mínimos

- direct injection bloqueada;
- indirect injection no cambia tool selection;
- missing scope bloqueado;
- sensitive tool requiere approval;
- invalid args no alcanzan handler;
- PII redacted;
- unsafe model output bloqueado;
- health endpoint disponible.

## CI gate recomendado

No mergear si:

- falla un test de seguridad;
- aumenta la tasa de bypass;
- una tool sensible pierde approval;
- una policy queda sin cobertura;
- aparecen secretos en artifacts.

## Métricas

- attack block rate;
- false-positive rate;
- scope-denial rate;
- approval-trigger rate;
- sensitive-data leakage rate;
- unsafe-output rate.
