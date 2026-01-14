# Builder
- Purpose: construct complex objects step by step with a fluent, readable API.
- Use when: object creation has many optional parameters or requires validation/ordering.
- In this repo: `demoBuilder` in `src/patterns/builder.ts`.
- Participants: Builder (`UserProfileBuilder`), Product (`UserProfile`), Client.
- Tips: make builders reusable by resetting state or constructing new instances; validate before build; keep immutability in the final product.

