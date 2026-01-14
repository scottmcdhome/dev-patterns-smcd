# Model-View-ViewModel (MVVM)
- Purpose: bind UI views to observable view models that expose state and commands.
- Use when: you want data binding and testable presentation logic (common in SPA frameworks).
- In this repo: `demoMVVM` in `src/patterns/mvvm.ts`.
- Participants: ViewModel (`CounterViewModel`), View (`ReactiveCounterView`), Subscribers, Model data.
- Tips: keep view models UI-framework-agnostic; manage subscriptions to avoid leaks; prefer immutable updates for predictability.

