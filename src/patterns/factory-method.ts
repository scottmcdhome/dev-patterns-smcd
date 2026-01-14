// @instruction Demonstrates the Factory Method pattern by letting subclasses decide which concrete product to instantiate.
// @related src/patterns/index.ts

interface Button {
  onClick(): string;
}

class WebButton implements Button {
  onClick(): string {
    return "Web button clicked";
  }
}

class MobileButton implements Button {
  onClick(): string {
    return "Mobile button tapped";
  }
}

abstract class Dialog {
  render(): string {
    const button = this.createButton();
    return button.onClick();
  }

  protected abstract createButton(): Button;
}

export class WebDialog extends Dialog {
  protected createButton(): Button {
    return new WebButton();
  }
}

export class MobileDialog extends Dialog {
  protected createButton(): Button {
    return new MobileButton();
  }
}

export const demoFactoryMethod = (platform: "web" | "mobile" = "web"): string => {
  const dialog: Dialog = platform === "web" ? new WebDialog() : new MobileDialog();
  return dialog.render();
};
