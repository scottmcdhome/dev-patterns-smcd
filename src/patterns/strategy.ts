// @instruction Demonstrates the Strategy pattern by swapping sorting algorithms at runtime.
// @related src/patterns/index.ts

export interface SortStrategy {
  sort(data: number[]): number[];
}

export class AscendingSort implements SortStrategy {
  sort(data: number[]): number[] {
    return [...data].sort((a, b) => a - b);
  }
}

export class DescendingSort implements SortStrategy {
  sort(data: number[]): number[] {
    return [...data].sort((a, b) => b - a);
  }
}

export class Sorter {
  constructor(private strategy: SortStrategy) {}

  setStrategy(strategy: SortStrategy): void {
    this.strategy = strategy;
  }

  execute(data: number[]): number[] {
    return this.strategy.sort(data);
  }
}

export const demoStrategy = (): number[][] => {
  const sorter = new Sorter(new AscendingSort());
  const asc = sorter.execute([3, 1, 2]);
  sorter.setStrategy(new DescendingSort());
  const desc = sorter.execute([3, 1, 2]);
  return [asc, desc];
};
