// @instruction Demonstrates the Builder pattern for assembling complex objects step by step with a fluent API.
// @related src/patterns/index.ts

export class UserProfile {
  constructor(
    public readonly name: string,
    public readonly age?: number,
    public readonly email?: string
  ) {}
}

export class UserProfileBuilder {
  private name = "unknown";
  private age?: number;
  private email?: string;

  setName(name: string): this {
    this.name = name;
    return this;
  }

  setAge(age: number): this {
    this.age = age;
    return this;
  }

  setEmail(email: string): this {
    this.email = email;
    return this;
  }

  build(): UserProfile {
    return new UserProfile(this.name, this.age, this.email);
  }
}

export const demoBuilder = (): UserProfile =>
  new UserProfileBuilder().setName("Ada Lovelace").setEmail("ada@example.com").build();
