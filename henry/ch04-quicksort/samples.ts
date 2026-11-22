function recursive_sum(arr: number[]): number {
  if (arr[0] === undefined) {
    return 0;
  }

  return arr[0] + recursive_sum(arr.slice(1));
}

function recursive_count(arr: number[]): number {
  // what if the array has empty spots within the array that evaluate to undefined?
  if (arr[0] === undefined) {
    return 0;
  }

  return 1 + recursive_count(arr.slice(1));
}

function recursive_max(arr: number[]): number {
  if (!arr.length) {
    throw Error("empty array");
  }

  if (arr.length === 1) {
    return arr[0];
  }

  const max = recursive_max(arr.slice(1));
  return arr[0] > max ? arr[0] : max;
}

function recursive_bs(
  array: number[],
  valueToFind: number,
): number | undefined {
  // base cases
  // 1. arr is empty, item isn't here
  // 2. the middle element is `find`, we can stop looking
  if (!array.length) return undefined;

  const midpoint = Math.floor((array.length - 1) / 2);
  const valueAtMidpoint = array[midpoint];
  if (valueAtMidpoint === valueToFind) {
    return midpoint;
  }

  // recursive cases
  if (valueToFind < valueAtMidpoint) {
    return recursive_bs(array.slice(0, midpoint), valueToFind);
  }

  const result = recursive_bs(array.slice(midpoint + 1), valueToFind);
  return result === undefined ? undefined : result + midpoint + 1;
}

function quick_sort(arr: number[]): number[] {
  if (arr.length <= 1) {
    return arr;
  }

  const pivot = arr[Math.floor(Math.random() * arr.length)];
  const { less, more, equal } = collect(arr, pivot);
  return [...quick_sort(less), ...equal, ...quick_sort(more)];
}

function collect(arr: number[], pivot: number) {
  const less: number[] = [];
  const more: number[] = [];
  const equal: number[] = [];

  for (const val of arr) {
    if (val < pivot) {
      less.push(val);
    } else if (val > pivot) {
      more.push(val);
    } else {
      equal.push(val);
    }
  }

  return { less, more, equal };
}

console.log(quick_sort([1, 9, 1, 10, 1, 2, 3, 5, 6, 7]));
