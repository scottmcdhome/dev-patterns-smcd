// @instruction Demonstrates the Facade pattern by exposing a simplified boot process for subsystem components.
// @related src/patterns/index.ts

class CPU {
  start(): string {
    return "CPU start sequence";
  }
}

class Memory {
  load(): string {
    return "Memory load";
  }
}

class Disk {
  read(): string {
    return "Disk read";
  }
}

export class ComputerFacade {
  private readonly cpu = new CPU();
  private readonly memory = new Memory();
  private readonly disk = new Disk();

  boot(): string[] {
    return [this.cpu.start(), this.memory.load(), this.disk.read(), "System ready"];
  }
}

export const demoFacade = (): string[] => new ComputerFacade().boot();
