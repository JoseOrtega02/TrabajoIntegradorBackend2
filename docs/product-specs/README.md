# Guía de especificaciones (para humanos)

Este documento explica cómo usamos las **specs** en el flujo de trabajo del proyecto.

## ¿Qué es una spec?

Una carpeta en `specs/` con la definición de una funcionalidad **antes** de escribir código:

```
specs/2026-06-nombre-feature/
  spec.md      # QUÉ y POR QUÉ (criterios de aceptación)
  plan.md      # CÓMO (fases numeradas)
  tasks.md     # Lista de tareas con checkboxes
  scratch.md   # Notas del agente (no se commitea)
```

## Flujo

1. **Vos** compartís los requisitos (consigna, user stories, etc.).
2. **El agente** crea la spec y te la muestra para validar.
3. Tras tu OK, implementa siguiendo `plan.md` y `tasks.md`.
4. Al terminar, ejecuta `make verify` y actualiza la documentación si hace falta.

## Dónde mirar

- Índice de specs: [index.md](index.md)
- Instrucciones para agentes: [AGENTS.md](../../AGENTS.md) (inglés)
- Arquitectura: [ARCHITECTURE.md](../../ARCHITECTURE.md)

## Estado actual

Todavía no hay specs de producto. La primera se creará cuando compartas los requisitos del trabajo integrador.
