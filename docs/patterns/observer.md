# Observer
- Purpose: define a one-to-many dependency so observers are notified automatically on state changes.
- Use when: you need event-driven updates without tight coupling between emitters and listeners.
- In this repo: `demoObserver` in `src/patterns/observer.ts`.
- Participants: Subject/Publisher (`EventBus`), Observers/Listeners, Client.
- Tips: expose unsubscribe; guard against exceptions in listeners; consider async delivery when observers are slow.

