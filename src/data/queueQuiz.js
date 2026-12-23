/**
 * Inline quiz questions for the seven Queue topics (3 per topic).
 */
export const QUEUE_QUIZ = {
  'enqueue-dequeue': [
    {
      id: 'queue-ed-q1',
      prompt: 'Which principle governs how items enter and leave a queue?',
      options: [
        { id: 'a', text: 'Last-in, first-out (LIFO)' },
        { id: 'b', text: 'First-in, first-out (FIFO)' },
        { id: 'c', text: 'Largest value leaves first' },
        { id: 'd', text: 'Random access removal' },
      ],
      answerId: 'b',
      explanation:
        'Items enter at the REAR and exit from the FRONT, so the oldest item is always served first (FIFO).',
    },
    {
      id: 'queue-ed-q2',
      prompt: 'In LinearQueue, why does dequeue reset front = 0 and rear = -1 when the queue becomes empty?',
      options: [
        { id: 'a', text: 'So previously dequeued slots can be reused once the queue empties.' },
        { id: 'b', text: 'Because front cannot hold any value larger than 0.' },
        { id: 'c', text: 'To sort the array in reverse.' },
        { id: 'd', text: 'To double CAPACITY.' },
      ],
      answerId: 'a',
      explanation:
        'Resetting front and rear when front > rear reclaims all 5 slots as soon as the queue empties.',
    },
    {
      id: 'queue-ed-q3',
      prompt: 'What is the time complexity of enqueue and dequeue in an array-backed queue?',
      options: [
        { id: 'a', text: 'O(n)' },
        { id: 'b', text: 'O(log n)' },
        { id: 'c', text: 'O(1)' },
        { id: 'd', text: 'O(n^2)' },
      ],
      answerId: 'c',
      explanation:
        'Moving front or rear by 1 does not shift any elements, so both operations take constant O(1) time.',
    },
  ],
  'peek-front': [
    {
      id: 'queue-peek-q1',
      prompt: 'Which slot does peekFront(value) read?',
      options: [
        { id: 'a', text: 'data[rear]' },
        { id: 'b', text: 'data[front]' },
        { id: 'c', text: 'data[0] always' },
        { id: 'd', text: 'data[CAPACITY - 1]' },
      ],
      answerId: 'b',
      explanation:
        'front always points to the oldest waiting element, even after earlier elements have been dequeued.',
    },
    {
      id: 'queue-peek-q2',
      prompt: 'Does peekFront modify front, rear, or data[]?',
      options: [
        { id: 'a', text: 'Yes, it increments front.' },
        { id: 'b', text: 'Yes, it decrements rear.' },
        { id: 'c', text: 'No, it is a read-only const method.' },
        { id: 'd', text: 'It removes data[front] and returns it.' },
      ],
      answerId: 'c',
      explanation:
        'peekFront inspects data[front] without advancing front or removing any item.',
    },
    {
      id: 'queue-peek-q3',
      prompt: 'What does peekFront return when front > rear?',
      options: [
        { id: 'a', text: 'true and sets value = 0' },
        { id: 'b', text: 'false because isEmpty() is true' },
        { id: 'c', text: 'The last dequeued element' },
        { id: 'd', text: 'CAPACITY' },
      ],
      answerId: 'b',
      explanation:
        'When the queue is empty, isEmpty() prevents an invalid read and peekFront returns false.',
    },
  ],
  'is-empty': [
    {
      id: 'queue-empty-q1',
      prompt: 'In LinearQueue (with front initialized to 0 and rear to -1), when is the queue empty?',
      options: [
        { id: 'a', text: 'front == rear' },
        { id: 'b', text: 'front > rear' },
        { id: 'c', text: 'rear == CAPACITY - 1' },
        { id: 'd', text: 'front == 0' },
      ],
      answerId: 'b',
      explanation:
        'Initially 0 > -1 is true, and after dequeuing the final item front passes rear, making front > rear true again.',
    },
    {
      id: 'queue-empty-q2',
      prompt: 'If front == rear == 2, how many elements are in the LinearQueue?',
      options: [
        { id: 'a', text: '0' },
        { id: 'b', text: '1' },
        { id: 'c', text: '2' },
        { id: 'd', text: '3' },
      ],
      answerId: 'b',
      explanation:
        'When front == rear, there is still 1 element at index 2, so isEmpty() returns false.',
    },
    {
      id: 'queue-empty-q3',
      prompt: 'Why must dequeue and peekFront call isEmpty() first?',
      options: [
        { id: 'a', text: 'To avoid underflow (reading an invalid slot when no items exist).' },
        { id: 'b', text: 'To wrap rear back to 0.' },
        { id: 'c', text: 'To check if CAPACITY is even.' },
        { id: 'd', text: 'To move rear forward.' },
      ],
      answerId: 'a',
      explanation:
        'Calling dequeue or peekFront when front > rear would read uninitialized slots, so isEmpty() guards both.',
    },
  ],
  'is-full': [
    {
      id: 'queue-full-q1',
      prompt: 'When does LinearQueue::isFull() return true?',
      options: [
        { id: 'a', text: 'When front == 0' },
        { id: 'b', text: 'When rear == CAPACITY - 1' },
        { id: 'c', text: 'When front > rear' },
        { id: 'd', text: 'Only when all 5 slots are currently occupied' },
      ],
      answerId: 'b',
      explanation:
        'LinearQueue checks rear == CAPACITY - 1, so once rear reaches the end of the array it reports full even if front > 0.',
    },
    {
      id: 'queue-full-q2',
      prompt: 'Suppose CAPACITY = 5, front = 2, and rear = 4. Can LinearQueue enqueue another item?',
      options: [
        { id: 'a', text: 'Yes, into slot 0.' },
        { id: 'b', text: 'No, isFull() is true (rear == 4) even though slots 0 and 1 are empty.' },
        { id: 'c', text: 'Yes, by shifting everything left automatically.' },
        { id: 'd', text: 'No, because the queue is empty.' },
      ],
      answerId: 'b',
      explanation:
        'This limitation—reporting full with free front slots—is the main reason Circular Queue exists.',
    },
    {
      id: 'queue-full-q3',
      prompt: 'Which queue variant solves LinearQueue’s wasted front slots without shifting elements?',
      options: [
        { id: 'a', text: 'Stack' },
        { id: 'b', text: 'Circular Queue using modulo wrap-around' },
        { id: 'c', text: 'Linear Search' },
        { id: 'd', text: 'Sorting the queue' },
      ],
      answerId: 'b',
      explanation:
        'CircularQueue wraps indices with % CAPACITY so freed front slots can be reused immediately.',
    },
  ],
  'single-ended': [
    {
      id: 'queue-single-q1',
      prompt: 'What defines a single-ended queue compared to a deque (double-ended queue)?',
      options: [
        { id: 'a', text: 'Insertions happen only at the rear and deletions happen only at the front.' },
        { id: 'b', text: 'Insertions and deletions happen at both ends.' },
        { id: 'c', text: 'It only holds one element at a time.' },
        { id: 'd', text: 'It removes from the rear first.' },
      ],
      answerId: 'a',
      explanation:
        'A standard single-ended queue strictly enforces enqueue at REAR and dequeue at FRONT.',
    },
    {
      id: 'queue-single-q2',
      prompt: 'If you enqueue 10, 20, 30 into an empty queue and dequeue twice, which value stays in the queue?',
      options: [
        { id: 'a', text: '10' },
        { id: 'b', text: '20' },
        { id: 'c', text: '30' },
        { id: 'd', text: 'None' },
      ],
      answerId: 'c',
      explanation:
        'The first two dequeues remove 10 then 20 in FIFO arrival order, leaving 30 at FRONT.',
    },
    {
      id: 'queue-single-q3',
      prompt: 'Which real-world scenario matches a single-ended FIFO queue?',
      options: [
        { id: 'a', text: 'Undo history in a text editor' },
        { id: 'b', text: 'A printer spooler serving jobs in arrival order' },
        { id: 'c', text: 'Browser Back button history' },
        { id: 'd', text: 'Function call stack' },
      ],
      answerId: 'b',
      explanation:
        'Jobs arrive at the back of the print line and print in first-come, first-served order.',
    },
  ],
  circular: [
    {
      id: 'queue-circ-q1',
      prompt: 'In CircularQueue (CAPACITY = 5), if front = 2 and count = 4, what index does enqueue write to?',
      options: [
        { id: 'a', text: '0' },
        { id: 'b', text: '1' },
        { id: 'c', text: '4' },
        { id: 'd', text: '6' },
      ],
      answerId: 'b',
      explanation:
        'rear = (front + count) % CAPACITY = (2 + 4) % 5 = 1, wrapping cleanly around the end of the array.',
    },
    {
      id: 'queue-circ-q2',
      prompt: 'Why does this CircularQueue track count instead of relying only on front and rear?',
      options: [
        { id: 'a', text: 'To distinguish an empty queue (count == 0) from a full queue (count == CAPACITY) cleanly.' },
        { id: 'b', text: 'Because C++ forbids modulo on rear.' },
        { id: 'c', text: 'To make enqueue O(n).' },
        { id: 'd', text: 'To reverse the array on wrap-around.' },
      ],
      answerId: 'a',
      explanation:
        'Without count (or wasting one slot), front and rear match for both empty and full ring buffers.',
    },
    {
      id: 'queue-circ-q3',
      prompt: 'In CircularQueue::dequeue, how does front wrap from index 4 back to 0 when CAPACITY = 5?',
      options: [
        { id: 'a', text: 'front = (front + 1) % CAPACITY' },
        { id: 'b', text: 'front = front - CAPACITY' },
        { id: 'c', text: 'front = 4' },
        { id: 'd', text: 'front = rear' },
      ],
      answerId: 'a',
      explanation:
        '(4 + 1) % 5 evaluates to 0, advancing front circularly in one O(1) expression.',
    },
  ],
  'using-array': [
    {
      id: 'queue-arr-q1',
      prompt: 'Why does LinearQueue::dequeue advance front instead of shifting every remaining element left?',
      options: [
        { id: 'a', text: 'Advancing front is O(1), whereas shifting all remaining elements would take O(n).' },
        { id: 'b', text: 'Shifting elements is impossible in C++ arrays.' },
        { id: 'c', text: 'Advancing front sorts the queue.' },
        { id: 'd', text: 'Shifting would cause stack overflow.' },
      ],
      answerId: 'a',
      explanation:
        'Updating front++ avoids linear O(n) memory movement on every dequeue, keeping operations O(1).',
    },
    {
      id: 'queue-arr-q2',
      prompt: 'What are the initial values of front and rear in an empty LinearQueue?',
      options: [
        { id: 'a', text: 'front = -1, rear = -1' },
        { id: 'b', text: 'front = 0, rear = -1' },
        { id: 'c', text: 'front = 0, rear = 0' },
        { id: 'd', text: 'front = 1, rear = 0' },
      ],
      answerId: 'b',
      explanation:
        'Starting with front = 0 and rear = -1 ensures front > rear (empty) initially, and the first enqueue (++rear -> 0) aligns front == rear == 0.',
    },
    {
      id: 'queue-arr-q3',
      prompt: 'What is the main drawback of a non-circular fixed array LinearQueue?',
      options: [
        { id: 'a', text: 'PeekFront takes O(n) time.' },
        { id: 'b', text: 'Repeated enqueue/dequeue can hit rear == CAPACITY - 1 while front slots sit unused.' },
        { id: 'c', text: 'It cannot hold negative numbers.' },
        { id: 'd', text: 'FIFO order is lost.' },
      ],
      answerId: 'b',
      explanation:
        'Without circular wrap-around, freed front indices stay unusable until the queue becomes completely empty.',
    },
  ],
}
