# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Proyecto

Calculadora de pedidos de delivery para una salteñería ficticia de Sopocachi, La Paz (repo de práctica del curso «Desarrollo de Software con IA y Claude Code»). Solo hay lógica de dominio en TypeScript puro: no hay UI, servidor ni base de datos. El código, los identificadores, los mensajes de error y los tests están en español; mantén ese idioma.

## Comandos

Requiere Node.js 22+.

```bash
npm install
npm test                                  # vitest run (todos los tests)
npm run test:watch                        # vitest en modo watch
npm run typecheck                         # tsc --noEmit (strict + noUncheckedIndexedAccess)
npx vitest run src/domain/pedido.test.ts  # un solo archivo
npx vitest run -t "envío es gratis"       # un solo test por nombre
```

No hay paso de build (`noEmit: true`) ni linter configurado.

## Arquitectura

Todo vive en `src/domain/`, con cada test (`*.test.ts`) junto a su módulo. El flujo principal es `calcularResumen(pedido)` en `pedido.ts`:

1. `validarPedido`: nombre del cliente (mín. 2 caracteres), celular (`celular.ts`: 8 dígitos que empiezan con 6 o 7; se ignoran espacios y guiones), items no vacíos, cantidades enteras positivas, productos existentes en el catálogo.
2. `calcularSubtotal`: precio de `catalogo.ts` × cantidad.
3. `calcularEnvio`: tarifa por zona de `zonas.ts`, o 0 si el subtotal llega a `ENVIO_GRATIS_DESDE` (Bs 150). La zona se valida siempre: una zona desconocida lanza error aunque el envío sea gratis.

El resultado es un `ResumenPedido` (subtotal, envío y total en centavos); un descuento nuevo (p. ej. la yapa) implica agregar un campo ahí.

Convenciones clave:
- **Dinero en centavos enteros** (tipo `Centavos` en `dinero.ts`): Bs 9,00 = `900`. Nunca uses decimales para montos. `formatearBs` da el formato boliviano (`Bs 1.130,50`: punto para miles, coma para decimales).
- **Errores como excepciones** con mensajes en español; los tests comprueban fragmentos del mensaje con `toThrow("...")`, así que cambiar un texto de error puede romper tests.
- El catálogo (`CATALOGO`) y las tarifas (`TARIFAS_ENVIO`) son constantes en código, buscadas por id o por nombre de zona exacto.
- Los productos tienen `categoria: "salteña" | "bebida"`, lo que permite aplicar reglas distintas por tipo. Cada sabor de salteña es un producto distinto (`saltena-pollo`, `saltena-carne`, `saltena-picante`), así que «mismo sabor» equivale a «mismo `productoId`».
- Los imports entre módulos van sin extensión (`./catalogo`), por `moduleResolution: "bundler"`.

## Tickets pendientes

`docs/tickets.md` tiene los pedidos de la dueña (p. ej. TICKET-07: yapa de una salteña gratis por docena del mismo sabor; TICKET-05: buscar la zona sin distinguir mayúsculas ni espacios). Algunos tickets dejan decisiones de negocio abiertas: pregunta al usuario o documenta la decisión tomada antes de implementar.
