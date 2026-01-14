// @instruction Demonstrates the Command pattern by encapsulating device actions as executable objects.
// @related src/patterns/index.ts

export interface Command {
  execute(): string;
}

class Light {
  on(): string {
    return "Light turned on";
  }

  off(): string {
    return "Light turned off";
  }
}

class TurnOnCommand implements Command {
  constructor(private readonly light: Light) {}

  execute(): string {
    return this.light.on();
  }
}

class TurnOffCommand implements Command {
  constructor(private readonly light: Light) {}

  execute(): string {
    return this.light.off();
  }
}

export class RemoteControl {
  private slot?: Command;

  setCommand(command: Command): void {
    this.slot = command;
  }

  pressButton(): string {
    return this.slot ? this.slot.execute() : "No command configured";
  }
}

export const demoCommand = (): string[] => {
  const light = new Light();
  const remote = new RemoteControl();
  remote.setCommand(new TurnOnCommand(light));
  const onResult = remote.pressButton();
  remote.setCommand(new TurnOffCommand(light));
  const offResult = remote.pressButton();
  return [onResult, offResult];
};
