# Chain of Responsibility
- Purpose: pass requests along a chain of handlers where each decides to handle or forward.
- Use when: you want flexible, decoupled processing pipelines (auth → validation → business logic).
- In this repo: `demoChainOfResponsibility` in `src/patterns/chain-of-responsibility.ts`.
- Participants: Handler base, Concrete Handlers (`AuthHandler`, `BodyHandler`), Client, Request context.
- Tips: ensure termination to avoid infinite loops; order handlers intentionally; make handlers stateless when possible for reuse.

