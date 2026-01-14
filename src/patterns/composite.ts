// @instruction Demonstrates the Composite pattern by treating individual items and groups uniformly.
// @related src/patterns/index.ts

export interface Component {
  describe(indent?: string): string[];
}

export class Leaf implements Component {
  constructor(private readonly name: string) {}

  describe(indent = ""): string[] {
    return [`${indent}${this.name}`];
  }
}

export class Composite implements Component {
  private readonly children: Component[] = [];

  constructor(private readonly name: string) {}

  add(child: Component): void {
    this.children.push(child);
  }

  describe(indent = ""): string[] {
    const lines = [`${indent}${this.name}`];
    for (const child of this.children) {
      lines.push(...child.describe(`${indent}  `));
    }
    return lines;
  }
}

export const demoComposite = (): string[] => {
  const root = new Composite("root");
  root.add(new Leaf("child-1"));
  const branch = new Composite("branch");
  branch.add(new Leaf("leaf-1"));
  branch.add(new Leaf("leaf-2"));
  root.add(branch);
  return root.describe();
};
