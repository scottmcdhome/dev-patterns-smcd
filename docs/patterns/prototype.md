# Prototype
- Purpose: clone objects to create new instances without coupling to their concrete classes or constructors.
- Use when: object creation is expensive, or you need copies with slight variations.
- In this repo: `demoPrototype` in `src/patterns/prototype.ts`.
- Participants: Prototype interface, Concrete Prototype (`Document`), Client.
- Tips: clarify shallow vs deep copy; include clone tests for nested structures; pair with registry of prototypes for reuse.

