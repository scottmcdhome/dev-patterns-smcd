# Strategy
- Purpose: define a family of algorithms, encapsulate each, and make them interchangeable at runtime.
- Use when: you need different algorithms for the same task (sorting, pricing) without conditionals.
- In this repo: `demoStrategy` in `src/patterns/strategy.ts`.
- Participants: Strategy interface, Concrete Strategies (`AscendingSort`, `DescendingSort`), Context (`Sorter`), Client.
- Tips: keep strategies stateless; allow strategy injection; document performance characteristics of each strategy.

