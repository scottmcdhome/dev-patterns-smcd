// @instruction Demonstrates the Chain of Responsibility pattern with composable request handlers.
// @related src/patterns/index.ts

export type RequestContext = {
  authenticated: boolean;
  body?: string;
};

abstract class Handler {
  private next?: Handler;

  setNext(next: Handler): Handler {
    this.next = next;
    return next;
  }

  handle(context: RequestContext): string {
    return this.next ? this.next.handle(context) : "Handled";
  }
}

class AuthHandler extends Handler {
  handle(context: RequestContext): string {
    if (!context.authenticated) {
      return "Rejected: unauthorized";
    }
    return super.handle(context);
  }
}

class BodyHandler extends Handler {
  handle(context: RequestContext): string {
    if (!context.body) {
      return "Rejected: missing body";
    }
    return `Processed body "${context.body}"`;
  }
}

export const demoChainOfResponsibility = (
  context: RequestContext = { authenticated: true, body: "hello" }
): string => {
  const auth = new AuthHandler();
  const body = new BodyHandler();
  auth.setNext(body);
  return auth.handle(context);
};
