# Divide and Conquer

- This is a recursive algorithm.
- There are two steps:
  - Figure out the base case.
  - Divide or decrease the problem until it becomes the base case.

# Inductive Proofs

# Quicksort

1. Pick a pivot. This is an element within the array.
2. Partition the array into two: elements less than the pivot and elements greater than the pivot.
   - How though? Using a loop? Is quicksort limited to sorted arrays?
3. Call quicksort recursively on both partitions.
4. return the merged arrays: quicksort(lower) + [pivot] + quicksort(higher)

## Big O Notation

- Quicksort is - on average - an O(n log n) algorithm, but this depends on the pivot selected.
- In the worst case, it's O (n ^ 2), as slow as selection sort.
- Merge sort, another sorting algorithm is **always** O(n log n). However, it is not always used over quick sort because QS has a smaller constant.
- Big O notation really means C * (notation), where C is the fixed amount of time the algorithm takes.
  - e.g for O(n ^2), where each op takes 10 seconds for 10 elements, we have a total time elapsed of: 10s * (10 ^ 2) = 1000s.
  - The constant only matters when two algorithms have the same Big O time. Quicksort is faster in practice because it hits the average case more often than the worst case.

## Selecting A Pivot

- Picking a pivot at random means quicksort will on average complete in O(n log n).

# Tips

- When writing a recursive function for an array, the base case is often an empty array or an array with one element.
