# Factory Method
- Purpose: let subclasses decide which concrete product to create while keeping creator logic in a base class.
- Use when: creation varies by context/platform but post-creation logic is shared.
- In this repo: `demoFactoryMethod` in `src/patterns/factory-method.ts`.
- Participants: Creator (`Dialog`), Factory Method (`createButton`), Products (`WebButton`, `MobileButton`), Clients.
- Tips: keep the factory method protected; avoid excessive subclass proliferation—consider strategies when variation is large.

