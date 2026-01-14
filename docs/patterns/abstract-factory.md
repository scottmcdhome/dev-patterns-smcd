# Abstract Factory
- Purpose: create families of related objects without binding client code to concrete classes.
- Use when: you need to switch entire product families (e.g., Mac vs Windows UI) at runtime or keep consistency across products.
- AKA: Kit.
- In this repo: `demoAbstractFactory` in `src/patterns/abstract-factory.ts`.
- Participants: `UIFactory` (abstract factory), concrete factories (`MacFactory`, `WinFactory`), abstract products (`Button`, `Checkbox`), concrete products.
- Tips: expose creation through factory interfaces; keep product families compatible; combine with Singleton to share factories when appropriate.

