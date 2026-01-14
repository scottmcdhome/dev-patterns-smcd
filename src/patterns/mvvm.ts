// @instruction Demonstrates the Model-View-ViewModel pattern with observable state.
// @related src/patterns/index.ts

type Subscriber = (value: number) => void;

export class CounterViewModel {
  private value = 0;
  private readonly subscribers: Subscriber[] = [];

  get current(): number {
    return this.value;
  }

  increment(): void {
    this.value += 1;
    this.notify();
  }

  subscribe(subscriber: Subscriber): void {
    this.subscribers.push(subscriber);
  }

  private notify(): void {
    this.subscribers.forEach((subscriber) => subscriber(this.value));
  }
}

class ReactiveCounterView {
  readonly renders: string[] = [];

  constructor(viewModel: CounterViewModel) {
    viewModel.subscribe((value) => {
      this.renders.push(`Count: ${value}`);
    });
  }
}

export const demoMVVM = (): string[] => {
  const vm = new CounterViewModel();
  const view = new ReactiveCounterView(vm);
  vm.increment();
  vm.increment();
  return view.renders;
};
