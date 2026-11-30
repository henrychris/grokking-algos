// Map every letter to a prime number: a = 2, b = 3, c = 5, d = 7, e = 11, and so on.
// For a string, the hash function is the sum of all the characters modulo the size of the hash.
// For example, if your hash size is 10, and the string is "bag", the index is 3 + 2 + 17 % 10 = 22 % 10 = 2.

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

const slot = new Array(10);

export const hashFn = (input: string): number | null => {
  const slotSize = slot.length;
  let result = 0;

  for (const i of input) {
    if (i.trim() === "") {
      result += 0;
      continue;
    }

    const primeValue =
      letterPrimes[i.toLowerCase() as keyof typeof letterPrimes];
    if (!primeValue) return null;

    result = result + primeValue;
  }
  return result % slotSize;
};

console.log("Hash: ", hashFn("A"));
console.log("Hash: ", hashFn("AA"));
console.log("Hash: ", hashFn("AAA"));
console.log("Hash: ", hashFn("AAAA"));
console.log("Hash: ", hashFn("Maus"));
console.log("Hash: ", hashFn("Fun Home"));
console.log("Hash: ", hashFn("Watchmen"));
