# Quick Start

This project hosts TypeScript examples for common design patterns under `src/patterns`.

## Setup
- `npm init -y`
- `npm install --save-dev typescript ts-node @types/node`
- `npx tsc --init` (accept defaults; enables module resolution)

## Run all demos
1) Create `scripts/demo.ts`:
```ts
import {
  demoAbstractFactory,
  demoAdapter,
  demoBuilder,
  demoChainOfResponsibility,
  demoCommand,
  demoComposite,
  demoDecorator,
  demoFacade,
  demoFactoryMethod,
  demoIterator,
  demoMVC,
  demoMVP,
  demoMVVM,
  demoObserver,
  demoPrototype,
  demoSingleton,
  demoState,
  demoStrategy,
  demoTemplateMethod,
} from "../src/patterns";

console.log("AbstractFactory:", demoAbstractFactory());
console.log("Adapter:", demoAdapter());
console.log("Builder:", demoBuilder());
console.log("ChainOfResponsibility:", demoChainOfResponsibility());
console.log("Command:", demoCommand());
console.log("Composite:", demoComposite());
console.log("Decorator:", demoDecorator());
console.log("Facade:", demoFacade());
console.log("FactoryMethod:", demoFactoryMethod());
console.log("Iterator:", demoIterator());
console.log("MVC:", demoMVC());
console.log("MVP:", demoMVP());
console.log("MVVM:", demoMVVM());
console.log("Observer:", demoObserver());
console.log("Prototype:", demoPrototype());
console.log("Singleton:", demoSingleton());
console.log("State:", demoState());
console.log("Strategy:", demoStrategy());
console.log("TemplateMethod:", demoTemplateMethod("json"));
```

2) Run with ts-node:
- `npx ts-node scripts/demo.ts`

Alternative: compile then run
- `npx tsc`
- `node dist/scripts/demo.js`
