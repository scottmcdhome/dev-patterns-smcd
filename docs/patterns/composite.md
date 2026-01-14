# Composite
- Purpose: treat individual objects and compositions uniformly via a common interface.
- Use when: representing hierarchical structures (UI trees, file systems) where leaves and groups share operations.
- In this repo: `demoComposite` in `src/patterns/composite.ts`.
- Participants: Component interface, Leaf, Composite (container), Client.
- Tips: keep operations meaningful for both leaves and composites; consider immutability if the tree should not change after build; watch for cycles.

