type Entry<K, V> = [key: K, value: V];

export class HashTable<V> {
  private buckets: Entry<string, V>[][];
  private count = 0;

  constructor(private capacity = 8) {
    // TODO: create `capacity` empty buckets.
    // Careful: Array(n).fill([]) puts the SAME array in every slot.
    this.buckets = [];
  }

  get size(): number {
    return this.count;
  }

  // Turn a string into a bucket index in [0, capacity).
  private hash(key: string): number {
    const letterPrimes = {
      a: 2,
      b: 3,
      c: 5,
      d: 7,
      e: 11,
      f: 13,
      g: 17,
      h: 19,
      i: 23,
      j: 29,
      k: 31,
      l: 37,
      m: 41,
      n: 43,
      o: 47,
      p: 53,
      q: 59,
      r: 61,
      s: 67,
      t: 71,
      u: 73,
      v: 79,
      w: 83,
      x: 89,
      y: 97,
      z: 101,
    };

    let result = 0;
    for (const k of key) {
      if (k.trim() === "") {
        result += 0;
        continue;
      }

      const primeValue =
        letterPrimes[k.toLowerCase() as keyof typeof letterPrimes];
      if (!primeValue) throw new Error("Invalid Key");

      result = result + primeValue;
    }

    return result % this.count;  }

  // Insert, or overwrite if the key already exists.
  set(key: string, value: V): void {
    // TODO: find the bucket, scan it for the key,
    // update in place or push a new entry.
    // Remember to keep `count` accurate.
    // TODO (last): resize when the table gets too full.
  }

  get(key: string): V | undefined {
    // TODO
    throw new Error("not implemented");
  }

  has(key: string): boolean {
    // TODO: should this work for a key whose value is undefined?
    throw new Error("not implemented");
  }

  delete(key: string): boolean {
    // TODO: return whether something was actually removed
    throw new Error("not implemented");
  }

  entries(): Entry<string, V>[] {
    // TODO: walk every bucket and collect every entry
    throw new Error("not implemented");
  }

  private loadFactor(): number {
    // TODO: count / capacity
    throw new Error("not implemented");
  }

  private resize(newCapacity: number): void {
    // TODO: make new buckets, re-insert every entry.
    // Why can't you just copy the old buckets over?
  }
}
