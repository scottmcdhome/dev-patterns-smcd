// @instruction Demonstrates the Model-View-Presenter pattern with a passive view driven by a presenter.
// @related src/patterns/index.ts

export interface CounterView {
  show(value: number): void;
  onIncrement(handler: () => void): void;
}

class PassiveCounterView implements CounterView {
  readonly renders: string[] = [];
  private handler?: () => void;

  show(value: number): void {
    this.renders.push(`Count: ${value}`);
  }

  onIncrement(handler: () => void): void {
    this.handler = handler;
  }

  simulateUserClick(): void {
    this.handler?.();
  }
}

export class CounterPresenter {
  private count = 0;

  constructor(private readonly view: CounterView) {
    this.view.onIncrement(() => this.increment());
  }

  private increment(): void {
    this.count += 1;
    this.view.show(this.count);
  }
}

export const demoMVP = (): string[] => {
  const view = new PassiveCounterView();
  new CounterPresenter(view);
  view.simulateUserClick();
  view.simulateUserClick();
  return view.renders;
};
