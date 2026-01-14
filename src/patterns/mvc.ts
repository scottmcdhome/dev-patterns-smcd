// @instruction Demonstrates the Model-View-Controller pattern using a counter example.
// @related src/patterns/index.ts

class CounterModel {
  private count = 0;

  get value(): number {
    return this.count;
  }

  increment(): void {
    this.count += 1;
  }
}

class RecordingView {
  readonly renders: string[] = [];

  render(value: number): void {
    this.renders.push(`Count: ${value}`);
  }
}

export class CounterController {
  constructor(private readonly model: CounterModel, private readonly view: RecordingView) {}

  increment(): void {
    this.model.increment();
    this.view.render(this.model.value);
  }
}

export const demoMVC = (): string[] => {
  const model = new CounterModel();
  const view = new RecordingView();
  const controller = new CounterController(model, view);
  controller.increment();
  controller.increment();
  return view.renders;
};
