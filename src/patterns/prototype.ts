// @instruction Demonstrates the Prototype pattern by cloning objects without depending on their concrete classes.
// @related src/patterns/index.ts

export interface Prototype<T> {
  clone(): T;
}

export class Document implements Prototype<Document> {
  constructor(public title: string, public body: string) {}

  clone(): Document {
    return new Document(this.title, this.body);
  }
}

export const demoPrototype = (): [string, string] => {
  const original = new Document("Spec", "Original body");
  const copy = original.clone();
  copy.title = "Copy";
  return [original.title, copy.title];
};
