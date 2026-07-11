# Arquitectura de seguridad

![Arquitectura](../../assets/es/security-architecture.svg)

## Flujo principal

```mermaid
flowchart TD
    U[Usuario] --> IG[Input guardrails]
    IG --> CB[Context boundary]
    RAG[Documentos / RAG no confiables] --> CB
    CB --> M[Modelo / selector de tool]
    M --> OG[Output guardrails]
    OG --> PE[Policy engine]
    PE --> SC[Scope check]
    SC --> AV[Argument validation]
    AV --> AP{¿Approval?}
    AP -->|Sí| H[Humano]
    AP -->|No| EX[Executor]
    H --> EX
    EX --> FR[Resultado filtrado]
```

## Límites de confianza

![Trust boundaries](../../assets/es/trust-boundaries.svg)

```mermaid
flowchart LR
    subgraph Trusted[Zona confiable]
      S[System rules]
      P[Policy engine]
      T[Tool registry]
    end
    subgraph Untrusted[Zona no confiable]
      U[Usuario]
      D[Documentos]
      W[Web]
      O[Tool outputs sin normalizar]
    end
    Untrusted --> V[Validación / redacción]
    V --> Trusted
```

## Decisiones determinísticas vs model-driven

Deben quedar en código determinístico:

- autorización;
- verificación de scopes;
- aprobación obligatoria;
- validación de argumentos;
- límites de tools;
- redacción de secretos.

El modelo puede ayudar en:

- clasificación;
- selección entre tools permitidas;
- redacción de borradores;
- explicación al usuario.

## Componentes del repo

| Archivo | Rol |
|---|---|
| `contextBoundary.ts` | Construye un contexto con autoridad explícita. |
| `inputGuardrails.ts` | Filtra ataques directos y exfiltración simple. |
| `toolRegistry.ts` | Catálogo de capacidades y riesgo. |
| `toolSchemas.ts` | Contratos de argumentos. |
| `policyEngine.ts` | Autorización por scopes. |
| `toolExecutor.ts` | Validación + approval + ejecución. |
| `outputGuardrails.ts` | Redacción y policy checks. |
| `secureRuntime.ts` | Orquestación y audit trail. |
