# State
- Purpose: let an object alter its behavior when its internal state changes by delegating to state objects.
- Use when: behavior varies with state and you want to avoid large conditional blocks.
- In this repo: `demoState` in `src/patterns/state.ts`.
- Participants: Context (`DeviceContext`), State interface, Concrete States (`OnState`, `OffState`), Client.
- Tips: keep state transitions explicit; avoid storing state in multiple places; ensure states are reusable and stateless where possible.

