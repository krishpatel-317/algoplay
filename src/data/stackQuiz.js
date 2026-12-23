/**
 * Inline quiz questions for the five Stack topics (3 per topic).
 */
export const STACK_QUIZ = {
  'push-pop': [
    {
      id: 'stack-pp-q1',
      prompt: 'Which order do elements leave a stack when popped?',
      options: [
        { id: 'a', text: 'First-in, first-out (FIFO)' },
        { id: 'b', text: 'Last-in, first-out (LIFO)' },
        { id: 'c', text: 'Smallest value first' },
        { id: 'd', text: 'Random index order' },
      ],
      answerId: 'b',
      explanation:
        'A stack always removes the most recently pushed item first (LIFO) from the TOP pointer.',
    },
    {
      id: 'stack-pp-q2',
      prompt: 'Why does push(value) check isFull() before writing data[++top] = value?',
      options: [
        { id: 'a', text: 'To sort the stack first.' },
        { id: 'b', text: 'To prevent writing past CAPACITY (stack overflow).' },
        { id: 'c', text: 'To reset top back to -1.' },
        { id: 'd', text: 'To double the array size automatically.' },
      ],
      answerId: 'b',
      explanation:
        'Writing past data[CAPACITY - 1] would overflow the fixed array bounds, so push returns false safely when full.',
    },
    {
      id: 'stack-pp-q3',
      prompt: 'In removed = data[top--], when is top decremented?',
      options: [
        { id: 'a', text: 'Before reading data[top].' },
        { id: 'b', text: 'After reading data[top] into removed.' },
        { id: 'c', text: 'Only when top reaches 0.' },
        { id: 'd', text: 'top is never decremented in pop.' },
      ],
      answerId: 'b',
      explanation:
        'Post-decrement (top--) reads the current top item first and then moves top down by one.',
    },
  ],
  peek: [
    {
      id: 'stack-peek-q1',
      prompt: 'What does peek(value) change inside the stack?',
      options: [
        { id: 'a', text: 'It decrements top by 1.' },
        { id: 'b', text: 'It clears the top slot to 0.' },
        { id: 'c', text: 'Nothing—both data[] and top stay unchanged.' },
        { id: 'd', text: 'It moves the top element to index 0.' },
      ],
      answerId: 'c',
      explanation:
        'peek is a read-only (const) method that inspects data[top] without modifying the stack.',
    },
    {
      id: 'stack-peek-q2',
      prompt: 'What happens if you call peek(value) on an empty stack (top == -1)?',
      options: [
        { id: 'a', text: 'It reads data[-1].' },
        { id: 'b', text: 'isEmpty() is true, so peek returns false.' },
        { id: 'c', text: 'It pushes 0 first.' },
        { id: 'd', text: 'It returns CAPACITY.' },
      ],
      answerId: 'b',
      explanation:
        'The isEmpty() guard prevents accessing data[-1] and returns false when the stack has no items.',
    },
    {
      id: 'stack-peek-q3',
      prompt: 'What is the time complexity of peek()?',
      options: [
        { id: 'a', text: 'O(1)' },
        { id: 'b', text: 'O(log n)' },
        { id: 'c', text: 'O(n)' },
        { id: 'd', text: 'O(n^2)' },
      ],
      answerId: 'a',
      explanation:
        'Because top tracks the exact index of the top item, reading data[top] takes constant O(1) time.',
    },
  ],
  'is-empty': [
    {
      id: 'stack-empty-q1',
      prompt: 'What value of top represents an empty array-backed stack?',
      options: [
        { id: 'a', text: '0' },
        { id: 'b', text: '-1' },
        { id: 'c', text: 'CAPACITY' },
        { id: 'd', text: 'CAPACITY - 1' },
      ],
      answerId: 'b',
      explanation:
        'Index 0 holds the first element, so top starts at -1 when zero elements are present.',
    },
    {
      id: 'stack-empty-q2',
      prompt: 'Which operations must check isEmpty() before reading data[top]?',
      options: [
        { id: 'a', text: 'push only' },
        { id: 'b', text: 'pop and peek' },
        { id: 'c', text: 'isFull only' },
        { id: 'd', text: 'None of them' },
      ],
      answerId: 'b',
      explanation:
        'Both pop and peek read data[top], so they must reject top == -1 to avoid stack underflow.',
    },
    {
      id: 'stack-empty-q3',
      prompt: 'If a stack holds 1 element at index 0, what does isEmpty() return?',
      options: [
        { id: 'a', text: 'true, because top is 0' },
        { id: 'b', text: 'false, because top (0) != -1' },
        { id: 'c', text: 'false only when CAPACITY == 1' },
        { id: 'd', text: 'It throws an error' },
      ],
      answerId: 'b',
      explanation:
        'When one item is at data[0], top equals 0, so top == -1 evaluates to false.',
    },
  ],
  'is-full': [
    {
      id: 'stack-full-q1',
      prompt: 'For CAPACITY = 5, which top value means the stack is full?',
      options: [
        { id: 'a', text: 'top == 5' },
        { id: 'b', text: 'top == 4' },
        { id: 'c', text: 'top == 0' },
        { id: 'd', text: 'top == -1' },
      ],
      answerId: 'b',
      explanation:
        'Valid 0-based indices for CAPACITY = 5 are 0..4, so top == CAPACITY - 1 (4) indicates every slot is occupied.',
    },
    {
      id: 'stack-full-q2',
      prompt: 'What error happens if push ignores isFull() when top == CAPACITY - 1?',
      options: [
        { id: 'a', text: 'Stack underflow' },
        { id: 'b', text: 'Stack overflow (out-of-bounds write)' },
        { id: 'c', text: 'Infinite loop' },
        { id: 'd', text: 'Nothing; it overwrites index 0' },
      ],
      answerId: 'b',
      explanation:
        'Incrementing top to CAPACITY and writing data[CAPACITY] writes past the array boundary, causing stack overflow.',
    },
    {
      id: 'stack-full-q3',
      prompt: 'If a stack has 4 items in a CAPACITY = 5 array, how many more pushes succeed?',
      options: [
        { id: 'a', text: '0' },
        { id: 'b', text: '1' },
        { id: 'c', text: '2' },
        { id: 'd', text: '4' },
      ],
      answerId: 'b',
      explanation:
        'Four items fill indices 0..3 (top = 3), leaving index 4 open for one more push before top == 4.',
    },
  ],
  'using-array': [
    {
      id: 'stack-arr-q1',
      prompt: 'Why is the bottom of an array-backed stack placed at index 0 rather than CAPACITY - 1?',
      options: [
        { id: 'a', text: 'So push only increments top and pop only decrements top without shifting elements.' },
        { id: 'b', text: 'Because C++ arrays cannot read the last index.' },
        { id: 'c', text: 'To make push take O(n) time.' },
        { id: 'd', text: 'Because index 0 is always larger.' },
      ],
      answerId: 'a',
      explanation:
        'Growing from index 0 upward keeps all existing slots stationary so push and pop run in O(1) time.',
    },
    {
      id: 'stack-arr-q2',
      prompt: 'In data[++top] = value, why is pre-increment (++top) used instead of post-increment (top++)?',
      options: [
        { id: 'a', text: 'Pre-increment moves top to the next free slot before writing value there.' },
        { id: 'b', text: 'Post-increment would add 2 to top.' },
        { id: 'c', text: 'Because top starts at 0.' },
        { id: 'd', text: 'They do the exact same thing here.' },
      ],
      answerId: 'a',
      explanation:
        'When top is -1, ++top advances top to 0 first so value is written into data[0] instead of data[-1].',
    },
    {
      id: 'stack-arr-q3',
      prompt: 'What is the main trade-off of implementing a stack with a fixed-size array?',
      options: [
        { id: 'a', text: 'Push and pop become O(n).' },
        { id: 'b', text: 'Fast O(1) cache-friendly operations, but bounded by CAPACITY.' },
        { id: 'c', text: 'Peek is impossible.' },
        { id: 'd', text: 'Elements must stay sorted.' },
      ],
      answerId: 'b',
      explanation:
        'A contiguous fixed array gives fast O(1) access without pointer overhead, at the cost of a fixed maximum CAPACITY.',
    },
  ],
}
