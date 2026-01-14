// @instruction Demonstrates the Iterator pattern with a custom collection exposing the iteration protocol.
// @related src/patterns/index.ts

export class NumberCollection implements Iterable<number> {
  constructor(private readonly data: number[]) {}

  [Symbol.iterator](): Iterator<number> {
    let index = 0;
    const { data } = this;
    return {
      next(): IteratorResult<number> {
        if (index < data.length) {
          return { value: data[index++], done: false };
        }
        return { value: undefined as unknown as number, done: true };
      },
    };
  }
}

export const demoIterator = (): number[] => {
  const values = new NumberCollection([1, 2, 3]);
  return [...values];
};
