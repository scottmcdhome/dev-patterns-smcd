// @instruction Demonstrates the Adapter pattern by converting a legacy payment interface to a modern one.
// @related src/patterns/index.ts

class LegacyPaymentGateway {
  payInCents(cents: number): string {
    return `Paid ${cents} cents through legacy gateway`;
  }
}

export interface PaymentProcessor {
  pay(amount: number): string;
}

export class PaymentAdapter implements PaymentProcessor {
  constructor(private readonly legacy: LegacyPaymentGateway = new LegacyPaymentGateway()) {}

  pay(amount: number): string {
    const cents = Math.round(amount * 100);
    return this.legacy.payInCents(cents);
  }
}

export const demoAdapter = (): string => new PaymentAdapter().pay(12.34);
