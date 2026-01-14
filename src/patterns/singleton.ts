// @instruction Demonstrates the Singleton pattern ensuring a single shared configuration instance.
// @related src/patterns/index.ts

export class Config {
  private static instance?: Config;

  private constructor(public readonly environment: string = "prod") {}

  static getInstance(environment?: string): Config {
    if (!Config.instance) {
      Config.instance = new Config(environment);
    }
    return Config.instance;
  }
}

export const demoSingleton = (): boolean => {
  const first = Config.getInstance("dev");
  const second = Config.getInstance("prod");
  return first === second && first.environment === "dev";
};
