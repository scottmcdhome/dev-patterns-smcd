# Template Method
- Purpose: define a skeleton of an algorithm in a base class while letting subclasses override specific steps.
- Use when: algorithms share structure but differ in certain operations (formatting, persistence, exporting).
- In this repo: `demoTemplateMethod` in `src/patterns/template-method.ts`.
- Participants: Abstract class (`DataExporter`), Concrete classes (`CSVExporter`, `JSONExporter`), Hook methods, Client.
- Tips: keep the template stable; clearly mark hook methods; avoid calling overridable methods from constructors.

