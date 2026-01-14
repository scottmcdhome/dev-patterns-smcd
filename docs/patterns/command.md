# Command
- Purpose: encapsulate a request as an object, allowing parameterization, queuing, logging, and undo.
- Use when: you need to decouple invokers from receivers or support redo/undo and macro commands.
- In this repo: `demoCommand` in `src/patterns/command.ts`.
- Participants: Command interface, Concrete Commands (`TurnOnCommand`, `TurnOffCommand`), Receiver (`Light`), Invoker (`RemoteControl`), Client.
- Tips: include metadata for auditing; consider a command bus for async execution; pair with Memento for undoable operations.

