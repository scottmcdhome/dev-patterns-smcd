# Iterator
- Purpose: provide a standard way to traverse a collection without exposing its internal representation.
- Use when: collections need multiple traversal strategies or you want to unify iteration across custom data structures.
- In this repo: `demoIterator` in `src/patterns/iterator.ts`.
- Participants: Iterable/Iterator, Concrete Collection (`NumberCollection`), Client.
- Tips: support `Symbol.iterator` in TypeScript for `for...of`; consider lazy iteration for large data; document iteration order.

