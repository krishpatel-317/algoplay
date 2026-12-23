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
      prompt: 'Why does AlgoPlay check s.size() == CAPACITY before calling s.push(value)?',
      options: [
        { id: 'a', text: 'Because std::stack throws on every push without it.' },
        { id: 'b', text: 'To enforce AlgoPlay’s 5-slot visual limit (std::stack grows automatically in normal C++).' },
        { id: 'c', text: 'To sort the stack first.' },
        { id: 'd', text: 'To reverse the stack order.' },
      ],
      answerId: 'b',
      explanation:
        'Standard std::stack grows dynamically on its own, so CAPACITY = 5 is a teaching limit added by AlgoPlay to demonstrate overflow.',
    },
    {
      id: 'stack-pp-q3',
      prompt: 'In C++ std::stack, why does pop() call s.top() before s.pop()?',
      options: [
        { id: 'a', text: 'Because s.pop() returns void and discards the top item without returning its value.' },
        { id: 'b', text: 'Because s.pop() removes from the bottom of the stack.' },
        { id: 'c', text: 'Because s.top() deletes the top item automatically.' },
        { id: 'd', text: 'Because s.pop() sorts the stack.' },
      ],
      answerId: 'a',
      explanation:
        'std::stack separates reading (s.top()) from removal (s.pop()), so you must read the value first if you want to save it.',
    },
  ],
  peek: [
    {
      id: 'stack-peek-q1',
      prompt: 'What does s.top() change inside a std::stack?',
      options: [
        { id: 'a', text: 'It removes the top element.' },
        { id: 'b', text: 'It clears the top slot to 0.' },
        { id: 'c', text: 'Nothing—s.top() reads the top element without modifying the stack.' },
        { id: 'd', text: 'It moves the top element to the bottom.' },
      ],
      answerId: 'c',
      explanation:
        'peek inspects s.top() without calling s.pop(), so the stack and its size remain unchanged.',
    },
    {
      id: 'stack-peek-q2',
      prompt: 'Why must peek check if (s.empty()) before calling s.top()?',
      options: [
        { id: 'a', text: 'Calling s.top() on an empty stack is undefined behavior in C++.' },
        { id: 'b', text: 's.top() returns CAPACITY when empty.' },
        { id: 'c', text: 's.empty() pushes 0 onto the stack.' },
        { id: 'd', text: 'To double the capacity.' },
      ],
      answerId: 'a',
      explanation:
        'The s.empty() guard ensures there is at least one element before calling s.top(), returning false safely if empty.',
    },
    {
      id: 'stack-peek-q3',
      prompt: 'What is the time complexity of reading s.top() in peek?',
      options: [
        { id: 'a', text: 'O(1)' },
        { id: 'b', text: 'O(log n)' },
        { id: 'c', text: 'O(n)' },
        { id: 'd', text: 'O(n^2)' },
      ],
      answerId: 'a',
      explanation:
        'std::stack only exposes its top element directly, so s.top() runs in constant O(1) time.',
    },
  ],
  'is-empty': [
    {
      id: 'stack-empty-q1',
      prompt: 'What does s.empty() return when zero elements are on the stack?',
      options: [
        { id: 'a', text: 'false' },
        { id: 'b', text: 'true' },
        { id: 'c', text: '-1' },
        { id: 'd', text: 'CAPACITY' },
      ],
      answerId: 'b',
      explanation:
        's.empty() returns true precisely when the container holds 0 elements (s.size() == 0).',
    },
    {
      id: 'stack-empty-q2',
      prompt: 'Which operations must check s.empty() before calling s.top()?',
      options: [
        { id: 'a', text: 'push only' },
        { id: 'b', text: 'pop and peek' },
        { id: 'c', text: 'isFull only' },
        { id: 'd', text: 'None of them' },
      ],
      answerId: 'b',
      explanation:
        'Both pop and peek call s.top(), so both must guard with s.empty() to avoid reading an empty stack (underflow).',
    },
    {
      id: 'stack-empty-q3',
      prompt: 'If a stack holds 1 element, what does s.empty() return?',
      options: [
        { id: 'a', text: 'true, because size is 1' },
        { id: 'b', text: 'false, because the stack is non-empty' },
        { id: 'c', text: 'false only when CAPACITY == 1' },
        { id: 'd', text: 'It throws an error' },
      ],
      answerId: 'b',
      explanation:
        'As long as at least one item is present (s.size() > 0), s.empty() returns false.',
    },
  ],
  'is-full': [
    {
      id: 'stack-full-q1',
      prompt: 'With AlgoPlay’s CAPACITY = 5 check, when does isFull(s) return true?',
      options: [
        { id: 'a', text: 'When s.size() == CAPACITY (5)' },
        { id: 'b', text: 'When s.size() == 0' },
        { id: 'c', text: 'When s.empty() is true' },
        { id: 'd', text: 'Always true' },
      ],
      answerId: 'a',
      explanation:
        'isFull compares s.size() against AlgoPlay’s fixed visual limit CAPACITY (5).',
    },
    {
      id: 'stack-full-q2',
      prompt: 'Why is CAPACITY a check added by AlgoPlay rather than a built-in std::stack limit?',
      options: [
        { id: 'a', text: 'Because std::stack only accepts strings.' },
        { id: 'b', text: 'Because std::stack grows dynamically on its own unless bounded by a fixed limit.' },
        { id: 'c', text: 'Because std::stack always stops at 3 elements.' },
        { id: 'd', text: 'Because s.size() cannot exceed 5 in C++.' },
      ],
      answerId: 'b',
      explanation:
        'By default std::stack wraps std::deque and grows dynamically; AlgoPlay caps it at 5 so overflow behavior can be visualized.',
    },
    {
      id: 'stack-full-q3',
      prompt: 'If a std::stack has 4 items and CAPACITY = 5, how many more pushes succeed before isFull() is true?',
      options: [
        { id: 'a', text: '0' },
        { id: 'b', text: '1' },
        { id: 'c', text: '2' },
        { id: 'd', text: '4' },
      ],
      answerId: 'b',
      explanation:
        'Pushing 1 more item brings s.size() from 4 to 5, matching CAPACITY.',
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
