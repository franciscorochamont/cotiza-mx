# AGENTS.md: Cotiza MX

## Proyecto
Generador de cotizaciones para freelancers en México. SPA sin backend;
los datos viven en localStorage.

## Stack
- React 19 + TypeScript (strict) + Vite
- Tailwind CSS 4
- Vitest para la lógica
- Sin librerías de estado: useState y custom hooks

## Comandos
- pnpm dev: servidor local
- pnpm build: compila y revisa tipos
- pnpm test: pruebas con Vitest
- pnpm lint: ESLint

## Estructura
- src/components: componentes de presentación, sin lógica de negocio
- src/hooks: useQuote (estado y acciones), useLocalStorage<T>
- src/utils: funciones puras de cálculo y formato de dinero
- src/types: tipos del dominio

## Reglas
- Componentes funcionales, PascalCase, uno por archivo.
- Prohibido any. Usa unknown y estrecha el tipo.
- Subtotal, descuento, IVA y total se calculan en utils/calculations.ts
  y nunca se guardan en el state.
- El dinero se maneja en centavos (number entero) y solo se formatea al mostrarlo.
- Textos de la interfaz en español; identificadores en inglés.
- Cada función de utils/ tiene su test.

## Definición de terminado
- build, test y lint pasan sin errores.
- La cotización se imprime en una sola hoja carta sin elementos de la interfaz.
- README con capturas, decisiones técnicas y link al deploy.
