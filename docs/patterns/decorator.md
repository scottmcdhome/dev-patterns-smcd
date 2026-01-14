# Decorator
- Purpose: add behavior to objects dynamically without altering their class.
- Use when: you need optional, stackable features (logging, caching, throttling) per instance.
- In this repo: `demoDecorator` in `src/patterns/decorator.ts`.
- Participants: Component interface, Concrete Component (`EmailNotifier`), Decorators (`SMSDecorator`, `SlackDecorator`), Client.
- Tips: keep decorator constructor signature consistent; document order sensitivity; avoid deep chains that obscure behavior.

