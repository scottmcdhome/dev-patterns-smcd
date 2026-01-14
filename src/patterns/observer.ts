// @instruction Demonstrates the Observer pattern with a simple event bus.
// @related src/patterns/index.ts

type Listener<T> = (payload: T) => void;

export class EventBus<T> {
  private readonly listeners: Listener<T>[] = [];

  subscribe(listener: Listener<T>): () => void {
    this.listeners.push(listener);
    return () => {
      const index = this.listeners.indexOf(listener);
      if (index >= 0) {
        this.listeners.splice(index, 1);
      }
    };
  }

  publish(payload: T): void {
    this.listeners.forEach((listener) => listener(payload));
  }
}

export const demoObserver = (): string[] => {
  const events: string[] = [];
  const bus = new EventBus<string>();
  bus.subscribe((message) => events.push(`Received: ${message}`));
  bus.publish("hello");
  bus.publish("world");
  return events;
};
