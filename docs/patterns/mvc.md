# Model-View-Controller (MVC)
- Purpose: separate domain state (Model), UI rendering (View), and input handling (Controller).
- Use when: you need clear separation of concerns and testable presentation logic.
- In this repo: `demoMVC` in `src/patterns/mvc.ts`.
- Participants: Model (`CounterModel`), View (`RecordingView`), Controller (`CounterController`), Client.
- Tips: avoid fat controllers; keep models UI-agnostic; views should render only what the controller provides.

