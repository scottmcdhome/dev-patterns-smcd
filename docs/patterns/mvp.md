# Model-View-Presenter (MVP)
- Purpose: drive a passive view via a presenter that handles presentation logic.
- Use when: you want easier unit testing of UI logic without UI frameworks or when views are hard to mock.
- In this repo: `demoMVP` in `src/patterns/mvp.ts`.
- Participants: View interface (`CounterView`), Concrete View (`PassiveCounterView`), Presenter (`CounterPresenter`), Model (implicit counter state).
- Tips: keep the view passive; the presenter should mediate all interactions; model updates flow through the presenter to the view.

