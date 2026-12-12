# Pedidos Salteñería Doña Remedios

Repositorio de práctica de la sesión 3 del curso «Desarrollo de Software con IA y Claude Code».

Calcula los pedidos de delivery de una salteñería de Sopocachi, La Paz: subtotal, costo de envío por zona y total, con validación del celular del cliente. El negocio es ficticio.

## Requisitos
- Node.js 22 o superior
- Git

## Comandos
```bash
npm install
npm test           # tests con Vitest
npm run typecheck  # TypeScript en modo strict
```

## Estructura
- `src/domain/`: reglas del negocio en TypeScript puro. Cada archivo tiene su test al lado.
- `docs/tickets.md`: pedidos pendientes de la dueña.
