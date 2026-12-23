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
      prompt: 'When calling dequeue(q, removed) on std::queue, why do we read q.front() before calling q.pop()?',
      options: [
        { id: 'a', text: 'Because q.pop() returns void and discards the front item without returning its value.' },
        { id: 'b', text: 'Because q.pop() removes from the rear.' },
        { id: 'c', text: 'Because q.front() deletes the item automatically.' },
        { id: 'd', text: 'To double CAPACITY.' },
      ],
      answerId: 'a',
      explanation:
        'Just like std::stack, std::queue separates reading q.front() from removing it with q.pop().',
    },
    {
      id: 'queue-ed-q3',
      prompt: 'In std::queue (backed by std::deque by default), what happens to capacity after dequeuing from a full queue?',
      options: [
        { id: 'a', text: 'Dequeued space is wasted until the queue completely empties.' },
        { id: 'b', text: 'Space is freed immediately so a new item can be enqueued right away.' },
        { id: 'c', text: 'The queue locks permanently.' },
        { id: 'd', text: 'All items reverse order.' },
      ],
      answerId: 'b',
      explanation:
        'Unlike a fixed naive linear array, std::queue frees the popped front slot immediately so q.size() drops and new pushes succeed.',
    },
  ],
  'peek-front': [
    {
      id: 'queue-peek-q1',
      prompt: 'Which method reads the oldest waiting element in std::queue without removing it?',
      options: [
        { id: 'a', text: 'q.back()' },
        { id: 'b', text: 'q.front()' },
        { id: 'c', text: 'q.top()' },
        { id: 'd', text: 'q.pop()' },
      ],
      answerId: 'b',
      explanation:
        'q.front() accesses the element at the front of the queue (the next item to leave) in O(1) time.',
    },
    {
      id: 'queue-peek-q2',
      prompt: 'Does calling q.front() modify the queue size or elements?',
      options: [
        { id: 'a', text: 'Yes, it removes the front element.' },
        { id: 'b', text: 'Yes, it moves front to back.' },
        { id: 'c', text: 'No, it only reads the front value without changing the queue.' },
        { id: 'd', text: 'It clears the entire queue.' },
      ],
      answerId: 'c',
      explanation:
        'peekFront reads q.front() without calling q.pop(), leaving the queue completely unchanged.',
    },
    {
      id: 'queue-peek-q3',
      prompt: 'What does peekFront return when q.empty() is true?',
      options: [
        { id: 'a', text: 'true and sets value = 0' },
        { id: 'b', text: 'false because the queue has no front element' },
        { id: 'c', text: 'The last dequeued element' },
        { id: 'd', text: 'CAPACITY' },
      ],
      answerId: 'b',
      explanation:
        'Checking q.empty() avoids reading an empty queue and returns false safely.',
    },
  ],
  'is-empty': [
    {
      id: 'queue-empty-q1',
      prompt: 'What does q.empty() return on a std::queue containing zero items?',
      options: [
        { id: 'a', text: 'false' },
        { id: 'b', text: 'true' },
        { id: 'c', text: '-1' },
        { id: 'd', text: 'CAPACITY' },
      ],
      answerId: 'b',
      explanation:
        'q.empty() returns true precisely when q.size() == 0 and false whenever at least one element is queued.',
    },
    {
      id: 'queue-empty-q2',
      prompt: 'If a std::queue currently holds 1 element, what does q.empty() return?',
      options: [
        { id: 'a', text: 'true' },
        { id: 'b', text: 'false' },
        { id: 'c', text: '0 only when capacity is 5' },
        { id: 'd', text: 'Undefined' },
      ],
      answerId: 'b',
      explanation:
        'One queued item means q.size() == 1 > 0, so q.empty() returns false.',
    },
    {
      id: 'queue-empty-q3',
      prompt: 'Why must dequeue and peekFront call q.empty() first?',
      options: [
        { id: 'a', text: 'To avoid underflow (calling q.front() or q.pop() on an empty queue).' },
        { id: 'b', text: 'To shift all items forward.' },
        { id: 'c', text: 'To check if CAPACITY is even.' },
        { id: 'd', text: 'To sort elements.' },
      ],
      answerId: 'a',
      explanation:
        'Calling q.front() or q.pop() on an empty std::queue is undefined behavior, so q.empty() guards both.',
    },
  ],
  'is-full': [
    {
      id: 'queue-full-q1',
      prompt: 'With AlgoPlay’s CAPACITY = 5 check on std::queue, when does isFull(q) return true?',
      options: [
        { id: 'a', text: 'When q.empty() is true' },
        { id: 'b', text: 'When q.size() == CAPACITY (5)' },
        { id: 'c', text: 'After dequeuing even 1 item' },
        { id: 'd', text: 'Never' },
      ],
      answerId: 'b',
      explanation:
        'isFull checks q.size() == CAPACITY (5), so the queue is full only when all 5 visual slots are currently occupied.',
    },
    {
      id: 'queue-full-q2',
      prompt: 'Suppose std::queue reaches CAPACITY = 5 and you dequeue one item. Can you immediately enqueue a new item?',
      options: [
        { id: 'a', text: 'Yes, q.size() drops to 4 so a new enqueue succeeds.' },
        { id: 'b', text: 'No, dequeued slots stay blocked forever.' },
        { id: 'c', text: 'Only if you dequeue all 5 items first.' },
        { id: 'd', text: 'No, std::queue throws on enqueue after dequeue.' },
      ],
      answerId: 'a',
      explanation:
        'In std::queue, q.pop() reduces size from 5 to 4 and frees room immediately—no front slots are wasted.',
    },
    {
      id: 'queue-full-q3',
      prompt: 'Why is CAPACITY = 5 checked explicitly in AlgoPlay’s std::queue C++ snippet?',
      options: [
        { id: 'a', text: 'Because std::queue grows dynamically on its own unless capped by application code.' },
        { id: 'b', text: 'Because C++ forbids queues larger than 5.' },
        { id: 'c', text: 'To sort the queue in O(1) time.' },
        { id: 'd', text: 'To convert FIFO into LIFO.' },
      ],
      answerId: 'a',
      explanation:
        'Standard std::queue expands as needed, so CAPACITY = 5 is an AlgoPlay limit added so overflow stays visualizable.',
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
