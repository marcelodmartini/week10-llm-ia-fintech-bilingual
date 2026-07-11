# Approvals, HITL y ejecución segura

## Por qué el approval es parte de la seguridad

Un approval gate desacopla la capacidad de **proponer** una acción de la autoridad para **ejecutarla**. Es especialmente importante cuando hay impacto monetario, contractual o reputacional.

## Acciones que requieren gate

- submit de disputa;
- bloqueo o cierre de tarjeta/cuenta;
- cambios de límite;
- condonaciones;
- overrides de riesgo;
- confirmaciones sensibles.

## Flujo recomendado

```mermaid
flowchart LR
    A[Leer] --> B[Proponer]
    B --> C[Validar policy y argumentos]
    C --> D[Persistir solicitud]
    D --> E[Revisión humana]
    E -->|Aprobar| F[Ejecutar con idempotency key]
    E -->|Rechazar| G[Escalar / explicar]
```

## Estado que debe persistirse

- request y actor;
- tool y argumentos redacted;
- policy version;
- motivo del approval;
- reviewer y decisión;
- idempotency key;
- timestamps;
- resultado final.

## Reanudación segura

Una implementación productiva debe reanudar desde checkpoint, volver a validar permisos y evitar doble ejecución. La aprobación no debe reutilizarse si cambió la tool, los argumentos o la policy.

## Anti-patterns

- ejecutar antes de aprobar y “revertir” después;
- aprobar una categoría genérica de acciones;
- guardar secretos completos en la solicitud;
- reintentar side effects sin idempotencia;
- permitir que el modelo falsifique la decisión humana.
