# Singleton
- Purpose: ensure a class has only one instance and provide global access to it.
- Use when: a single shared resource/config is required (sparingly).
- In this repo: `demoSingleton` in `src/patterns/singleton.ts`.
- Participants: Singleton class (`Config`), Clients.
- Tips: avoid overuse—prefer dependency injection; handle initialization order; consider test hooks to reset state.

