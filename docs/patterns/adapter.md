# Adapter
- Purpose: translate one interface into another so clients can work with incompatible components.
- Use when: integrating legacy APIs or third-party libs that do not match your expected interface.
- AKA: Wrapper.
- In this repo: `demoAdapter` in `src/patterns/adapter.ts`.
- Participants: Target interface (`PaymentProcessor`), Adapter (`PaymentAdapter`), Adaptee (`LegacyPaymentGateway`), Client.
- Tips: keep adapters thin; avoid leaking adaptee types to the client; prefer composition over inheritance for adapters.

