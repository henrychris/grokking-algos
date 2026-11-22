function countdown(i: number) {
  console.log(i);

  // base case
  if (i <= 0) {
    return;
  }

  // recursive case
  countdown(i - 1);
}

function factorial(x: number): number {
  if (x === 1) {
    return 1;
  }

  return x * factorial(x - 1);
}

function reverse(str: string): string {
  if (str.length === 0) return "";

  return str[str.length - 1] + reverse(str.slice(0, -1));
}

function sum_digits(num: number): number {
  if (!Number.isInteger(num)) throw new Error("not an integer");

  num = Math.abs(num);
  if (num === 0) return 0;

  return (num % 10) + sum_digits(Math.floor(num / 10));
}

function power(num: number, pow: number): number {
  if (pow === 0) {
    return 1;
  }

  return pow < 0 ? (1 / num) * power(num, pow + 1) : num * power(num, pow - 1);
}
console.log(power(2, 5)); // expected: 32
console.log(power(3, 2)); // expected: 9
console.log(power(4, -2));
console.log(power(2, -2)); // 1/4 -> 0.25

// function count_occurrences(arr: number[], num: number): number {}
