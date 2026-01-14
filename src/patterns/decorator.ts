// @instruction Demonstrates the Decorator pattern by layering notification behaviors dynamically.
// @related src/patterns/index.ts

export interface Notifier {
  send(message: string): string[];
}

export class EmailNotifier implements Notifier {
  send(message: string): string[] {
    return [`Email: ${message}`];
  }
}

export class SMSDecorator implements Notifier {
  constructor(private readonly wrappee: Notifier) {}

  send(message: string): string[] {
    return [...this.wrappee.send(message), `SMS: ${message}`];
  }
}

export class SlackDecorator implements Notifier {
  constructor(private readonly wrappee: Notifier) {}

  send(message: string): string[] {
    return [...this.wrappee.send(message), `Slack: ${message}`];
  }
}

export const demoDecorator = (): string[] => {
  const notifier: Notifier = new SlackDecorator(new SMSDecorator(new EmailNotifier()));
  return notifier.send("Hello team");
};
