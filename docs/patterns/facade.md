# Facade
- Purpose: provide a simplified interface to a complex subsystem.
- Use when: exposing a clean entry point (e.g., booting a system) while hiding internal complexity.
- In this repo: `demoFacade` in `src/patterns/facade.ts`.
- Participants: Facade (`ComputerFacade`), Subsystems (`CPU`, `Memory`, `Disk`), Client.
- Tips: facades should not hide important capabilities; keep them thin and delegating; combine with DI to swap subsystem implementations.

