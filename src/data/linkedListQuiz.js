/**
 * Inline quiz questions for the seven Linked List topics (3 per topic).
 */
export const LINKED_LIST_QUIZ = {
  singly: [
    {
      id: 'll-singly-q1',
      prompt: 'What marks the end of a standard singly linked list?',
      options: [
        { id: 'a', text: 'The last node has next == nullptr.' },
        { id: 'b', text: 'The last node points back to head.' },
        { id: 'c', text: 'A capacity counter equals 0.' },
        { id: 'd', text: 'The last node has data == -1.' },
      ],
      answerId: 'a',
      explanation:
        'Each node stores data and one next pointer; the tail node terminates the chain with next == nullptr.',
    },
    {
      id: 'll-singly-q2',
      prompt: 'Why is accessing the 5th element of a singly linked list O(n) rather than O(1)?',
      options: [
        { id: 'a', text: 'Nodes are stored in non-contiguous heap memory, so you must follow next links from head.' },
        { id: 'b', text: 'C++ forbids pointers to integers.' },
        { id: 'c', text: 'Each node must be sorted before reading.' },
        { id: 'd', text: 'head points to the middle node.' },
      ],
      answerId: 'a',
      explanation:
        'Without contiguous array indexing, reaching position k requires walking k next pointers starting at head.',
    },
    {
      id: 'll-singly-q3',
      prompt: 'Which pointer direction can a singly linked list walk?',
      options: [
        { id: 'a', text: 'Forward only (head toward nullptr).' },
        { id: 'b', text: 'Backward only.' },
        { id: 'c', text: 'Both forward and backward directly.' },
        { id: 'd', text: 'Random jump by index.' },
      ],
      answerId: 'a',
      explanation:
        'Each Node only carries a single next pointer, so traversal moves strictly forward from head.',
    },
  ],
  doubly: [
    {
      id: 'll-doubly-q1',
      prompt: 'What extra pointer does each DNode store compared to a singly Node?',
      options: [
        { id: 'a', text: 'A tail pointer on every node' },
        { id: 'b', text: 'A prev pointer linking back to the previous node' },
        { id: 'c', text: 'An integer capacity field' },
        { id: 'd', text: 'A second data field' },
      ],
      answerId: 'b',
      explanation:
        'Storing both prev and next lets traversal walk forward from head or backward from tail.',
    },
    {
      id: 'll-doubly-q2',
      prompt: 'In append(head, tail, value), what happens when tail is nullptr (empty list)?',
      options: [
        { id: 'a', text: 'append fails and returns without linking.' },
        { id: 'b', text: 'Both head and tail are set to the new node.' },
        { id: 'c', text: 'Only tail updates; head stays nullptr.' },
        { id: 'd', text: 'It sets node->prev = node.' },
      ],
      answerId: 'b',
      explanation:
        'The first appended node is both the start (head) and end (tail) of the doubly linked list.',
    },
    {
      id: 'll-doubly-q3',
      prompt: 'How does traverseBackward(tail) step to the preceding node?',
      options: [
        { id: 'a', text: 'cur = cur->next' },
        { id: 'b', text: 'cur = cur->prev' },
        { id: 'c', text: 'cur = head' },
        { id: 'd', text: 'cur = cur - 1' },
      ],
      answerId: 'b',
      explanation:
        'Starting at tail and following cur = cur->prev visits nodes in reverse order until cur reaches nullptr.',
    },
  ],
  traversal: [
    {
      id: 'll-trav-q1',
      prompt: 'What stops the loop for (Node* cur = head; cur != nullptr; cur = cur->next)?',
      options: [
        { id: 'a', text: 'When cur reaches nullptr after the tail node.' },
        { id: 'b', text: 'When cur->data equals 0.' },
        { id: 'c', text: 'When cur == head.' },
        { id: 'd', text: 'When cur->next == cur.' },
      ],
      answerId: 'a',
      explanation:
        'The tail node’s next pointer is nullptr, so advancing cur = cur->next terminates the loop cleanly.',
    },
    {
      id: 'll-trav-q2',
      prompt: 'Why must traverse use a separate cur pointer instead of advancing head directly?',
      options: [
        { id: 'a', text: 'Moving head would lose the reference to the start of the list (if passed by reference).' },
        { id: 'b', text: 'head cannot be compared to nullptr.' },
        { id: 'c', text: 'cur makes the loop O(1).' },
        { id: 'd', text: 'C++ forbids reading head->data.' },
      ],
      answerId: 'a',
      explanation:
        'Using a cursor variable cur preserves head pointing to the front of the list.',
    },
    {
      id: 'll-trav-q3',
      prompt: 'What is the time and extra space complexity of linked list traversal?',
      options: [
        { id: 'a', text: 'Time O(1), Space O(1)' },
        { id: 'b', text: 'Time O(n), Space O(1)' },
        { id: 'c', text: 'Time O(n), Space O(n)' },
        { id: 'd', text: 'Time O(log n), Space O(1)' },
      ],
      answerId: 'b',
      explanation:
        'It visits all n nodes once in O(n) time using only one pointer variable cur in O(1) space.',
    },
  ],
  insertion: [
    {
      id: 'll-ins-q1',
      prompt: 'What is the time complexity of inserting a new node at index 0 (head)?',
      options: [
        { id: 'a', text: 'O(1), because head = new Node{value, head} needs no traversal.' },
        { id: 'b', text: 'O(n), because all existing nodes must shift right.' },
        { id: 'c', text: 'O(log n).' },
        { id: 'd', text: 'O(n^2).' },
      ],
      answerId: 'a',
      explanation:
        'Unlike arrays, inserting at the head of a linked list only allocates one node and updates head in O(1) time.',
    },
    {
      id: 'll-ins-q2',
      prompt: 'When inserting at position index > 0, which node does the loop walk to?',
      options: [
        { id: 'a', text: 'The node at index + 1' },
        { id: 'b', text: 'The predecessor node prev at index - 1' },
        { id: 'c', text: 'Always the tail node' },
        { id: 'd', text: 'Always index 0' },
      ],
      answerId: 'b',
      explanation:
        'Stopping at prev (index - 1) lets us splice the new node right after it with prev->next = new Node{value, prev->next}.',
    },
    {
      id: 'll-ins-q3',
      prompt: 'In prev->next = new Node{value, prev->next}, why is prev->next passed into the constructor before reassigning prev->next?',
      options: [
        { id: 'a', text: 'So the new node points to the remaining suffix before prev->next is overwritten.' },
        { id: 'b', text: 'To delete the rest of the list.' },
        { id: 'c', text: 'To reverse the list automatically.' },
        { id: 'd', text: 'To set head to nullptr.' },
      ],
      answerId: 'a',
      explanation:
        'Evaluating the right-hand side first captures the old prev->next pointer so the chain after index is never lost.',
    },
  ],
  deletion: [
    {
      id: 'll-del-q1',
      prompt: 'How does deleteAt unlink the head node when index == 0?',
      options: [
        { id: 'a', text: 'Shifts all later nodes left one slot.' },
        { id: 'b', text: 'Advances head = head->next and deletes the old target node.' },
        { id: 'c', text: 'Sets head->data = 0.' },
        { id: 'd', text: 'Loops until the tail.' },
      ],
      answerId: 'b',
      explanation:
        'Saving target = head, moving head = head->next, and calling delete target removes the front node in O(1) time.',
    },
    {
      id: 'll-del-q2',
      prompt: 'When deleting at index > 0, what links around the removed node?',
      options: [
        { id: 'a', text: 'prev->next = target->next' },
        { id: 'b', text: 'target->next = prev' },
        { id: 'c', text: 'head = target->next' },
        { id: 'd', text: 'prev = nullptr' },
      ],
      answerId: 'a',
      explanation:
        'Pointing prev->next directly to target->next bypasses target cleanly before freeing target.',
    },
    {
      id: 'll-del-q3',
      prompt: 'Why must deleteAt check if (target == nullptr) after walking to prev?',
      options: [
        { id: 'a', text: 'prev might be the tail node, meaning index is out of bounds.' },
        { id: 'b', text: 'To delete the tail twice.' },
        { id: 'c', text: 'Because target is always head.' },
        { id: 'd', text: 'To insert a new node at the end.' },
      ],
      answerId: 'a',
      explanation:
        'If index == length, prev lands on the last node and prev->next is nullptr, so there is no node at index to delete.',
    },
  ],
  searching: [
    {
      id: 'll-search-q1',
      prompt: 'Why cannot standard Binary Search run in O(log n) on a singly linked list?',
      options: [
        { id: 'a', text: 'A linked list cannot jump directly to the middle node in O(1) time.' },
        { id: 'b', text: 'Linked lists cannot hold integers.' },
        { id: 'c', text: 'head cannot be compared.' },
        { id: 'd', text: 'next pointers only store negative numbers.' },
      ],
      answerId: 'a',
      explanation:
        'Without O(1) random access by index, finding mid requires walking nodes linearly anyway.',
    },
    {
      id: 'll-search-q2',
      prompt: 'If a linked list contains duplicate matching values, which index does search(head, target) return?',
      options: [
        { id: 'a', text: 'The index of the last match.' },
        { id: 'b', text: 'The index of the first match from head.' },
        { id: 'c', text: 'The sum of all matching indices.' },
        { id: 'd', text: '-1' },
      ],
      answerId: 'b',
      explanation:
        'Because search walks from index 0 and returns i immediately when cur->data == target, it returns the first match.',
    },
    {
      id: 'll-search-q3',
      prompt: 'What does search(head, target) return when target is absent?',
      options: [
        { id: 'a', text: '0' },
        { id: 'b', text: 'nullptr' },
        { id: 'c', text: '-1' },
        { id: 'd', text: 'list length' },
      ],
      answerId: 'c',
      explanation:
        'Once cur reaches nullptr without a match, the function returns -1 as a sentinel for not found.',
    },
  ],
  reverse: [
    {
      id: 'll-rev-q1',
      prompt: 'Why does iterative linked list reversal save Node* next = cur->next before cur->next = prev?',
      options: [
        { id: 'a', text: 'Overwriting cur->next first would lose the pointer to the rest of the list.' },
        { id: 'b', text: 'To allocate a copy of every node.' },
        { id: 'c', text: 'To skip every other node.' },
        { id: 'd', text: 'Because prev starts at tail.' },
      ],
      answerId: 'a',
      explanation:
        'Saving next keeps a handle on the unreversed suffix before flipping cur->next backward to prev.',
    },
    {
      id: 'll-rev-q2',
      prompt: 'When the while (cur != nullptr) loop finishes, which pointer holds the new head?',
      options: [
        { id: 'a', text: 'cur' },
        { id: 'b', text: 'next' },
        { id: 'c', text: 'prev' },
        { id: 'd', text: 'nullptr' },
      ],
      answerId: 'c',
      explanation:
        'cur and next have reached nullptr, while prev sits on the former tail node—now the head of the reversed list.',
    },
    {
      id: 'll-rev-q3',
      prompt: 'What is the time and extra space complexity of iterative reverse(head)?',
      options: [
        { id: 'a', text: 'Time O(n), Space O(n)' },
        { id: 'b', text: 'Time O(n), Space O(1)' },
        { id: 'c', text: 'Time O(n^2), Space O(1)' },
        { id: 'd', text: 'Time O(1), Space O(1)' },
      ],
      answerId: 'b',
      explanation:
        'It reverses each link in a single pass (O(n) time) using only three pointer variables (prev, cur, next) in O(1) space.',
    },
  ],
}
