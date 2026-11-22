# Recursion

- Simply put, recursion is when a function calls itself. 
- Note that it doesn't offer a performance benefit, instead, it may be more legible to the reader than a loop. But loops are usually better for performance. 
- According to Leigh Caldwell: "Loops may achieve a performance gain for your program. Recursion may achieve a performance gain for your programmer. Choose which is more important in your situation!"
- Recursion can be memory intensive & as data is stored on the call stack for each recursive call.

## Base & Recursive Case

- Recursive case: when the function calls itself.
- Base case: when the function doesn't call itself, preventing an infinite loop.

## The Call Stack

- A stack is a simple data structure with two actions:
  - push: adds an item to the top of the stack
  - pop: removes the item at the top of the stack
- A computer uses a call stack to track the operations in a program. Each time a function is called, it is added to the top of the stack. When the function finishes & returns control to the caller, it is knocked off the stack.
  - In the meantime, while the called function is running, the caller function is paused in a partially completed state.