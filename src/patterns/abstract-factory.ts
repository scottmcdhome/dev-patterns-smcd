// @instruction Demonstrates the Abstract Factory pattern for creating related UI components without binding to concrete classes.
// @related src/patterns/index.ts

export interface Button {
  render(): string;
}

export interface Checkbox {
  toggle(): string;
}

export interface UIFactory {
  createButton(): Button;
  createCheckbox(): Checkbox;
}

class MacButton implements Button {
  render(): string {
    return "Render Mac button";
  }
}

class MacCheckbox implements Checkbox {
  toggle(): string {
    return "Toggle Mac checkbox";
  }
}

class WinButton implements Button {
  render(): string {
    return "Render Windows button";
  }
}

class WinCheckbox implements Checkbox {
  toggle(): string {
    return "Toggle Windows checkbox";
  }
}

export class MacFactory implements UIFactory {
  createButton(): Button {
    return new MacButton();
  }

  createCheckbox(): Checkbox {
    return new MacCheckbox();
  }
}

export class WinFactory implements UIFactory {
  createButton(): Button {
    return new WinButton();
  }

  createCheckbox(): Checkbox {
    return new WinCheckbox();
  }
}

export const demoAbstractFactory = (factory: UIFactory = new MacFactory()): string[] => {
  const button = factory.createButton();
  const checkbox = factory.createCheckbox();
  return [button.render(), checkbox.toggle()];
};
