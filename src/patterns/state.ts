// @instruction Demonstrates the State pattern by delegating behavior to encapsulated state objects.
// @related src/patterns/index.ts

interface PowerState {
  turnOn(context: DeviceContext): string;
  turnOff(context: DeviceContext): string;
}

class OnState implements PowerState {
  turnOn(): string {
    return "Already on";
  }

  turnOff(context: DeviceContext): string {
    context.setState(new OffState());
    return "Turning off";
  }
}

class OffState implements PowerState {
  turnOn(context: DeviceContext): string {
    context.setState(new OnState());
    return "Turning on";
  }

  turnOff(): string {
    return "Already off";
  }
}

export class DeviceContext {
  constructor(private state: PowerState = new OffState()) {}

  setState(state: PowerState): void {
    this.state = state;
  }

  pressOn(): string {
    return this.state.turnOn(this);
  }

  pressOff(): string {
    return this.state.turnOff(this);
  }
}

export const demoState = (): string[] => {
  const device = new DeviceContext();
  return [device.pressOn(), device.pressOff(), device.pressOff()];
};
