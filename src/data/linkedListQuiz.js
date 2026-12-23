/**
 * Inline quiz questions for the seven Linked List topics (3 per topic).
 */
export const LINKED_LIST_QUIZ = {
  singly: [
    {
      id: 'll-singly-q1',
      prompt: 'What kind of links does C++ std::forward_list maintain?',
      options: [
        { id: 'a', text: 'Forward-only next pointers ending at list.end().' },
        { id: 'b', text: 'Both forward and backward pointers on every node.' },
        { id: 'c', text: 'Contiguous array indices.' },
        { id: 'd', text: 'Circular links connecting tail directly to head.' },
      ],
      answerId: 'a',
      explanation:
        'std::forward_list is C++’s singly linked list container: each node links forward only toward end().',
    },
    {
      id: 'll-singly-q2',
      prompt: 'Why is reaching the 5th element of std::forward_list O(n) rather than O(1)?',
      options: [
        { id: 'a', text: 'Nodes are linked via pointers, so you must step forward node by node from begin().' },
        { id: 'b', text: 'C++ forbids pointers to integers.' },
        { id: 'c', text: 'Each node must be sorted before reading.' },
        { id: 'd', text: 'list.end() points to the middle node.' },
      ],
      answerId: 'a',
      explanation:
        'Without contiguous memory indexing, reaching position k requires walking k forward links starting from the front.',
    },
    {
      id: 'll-singly-q3',
      prompt: 'Which pointer direction can std::forward_list iterate?',
      options: [
        { id: 'a', text: 'Forward only (begin() toward end()).' },
        { id: 'b', text: 'Backward only.' },
        { id: 'c', text: 'Both forward and backward directly.' },
        { id: 'd', text: 'Random jump by index.' },
      ],
      answerId: 'a',
      explanation:
        'Because each singly linked node only carries a forward link, iteration moves strictly forward from begin() to end().',
    },
  ],
  doubly: [
    {
      id: 'll-doubly-q1',
      prompt: 'What advantage does std::list (doubly linked list) have over std::forward_list?',
      options: [
        { id: 'a', text: 'It supports O(1) random access by index.' },
        { id: 'b', text: 'Each node links both forward and backward, allowing rbegin()/rend() reverse traversal.' },
        { id: 'c', text: 'It uses less memory per node.' },
        { id: 'd', text: 'It stores all nodes in a single fixed array.' },
      ],
      answerId: 'b',
      explanation:
        'Storing both prev and next links lets std::list iterate forward (begin -> end) or backward (rbegin -> rend).',
    },
    {
      id: 'll-doubly-q2',
      prompt: 'Which iterators does traverseBackward use on std::list<int>?',
      options: [
        { id: 'a', text: 'list.begin() to list.end()' },
        { id: 'b', text: 'list.rbegin() to list.rend()' },
        { id: 'c', text: 'list.before_begin() to list.end()' },
        { id: 'd', text: 'list.front() to list.back()' },
      ],
      answerId: 'b',
      explanation:
        'rbegin() starts at the last element and ++it walks backward toward rend() right before the first element.',
    },
    {
      id: 'll-doubly-q3',
      prompt: 'In std::list<int>, what happens when you increment a reverse iterator (++it)?',
      options: [
        { id: 'a', text: 'It steps toward the front of the list (preceding node).' },
        { id: 'b', text: 'It steps toward the back of the list.' },
        { id: 'c', text: 'It jumps to list.begin().' },
        { id: 'd', text: 'It erases the current element.' },
      ],
      answerId: 'a',
      explanation:
        'Reverse iterators invert traversal direction: advancing ++it follows the prev link backward from tail toward head.',
    },
  ],
  traversal: [
    {
      id: 'll-trav-q1',
      prompt: 'When does for (int x : list) on std::forward_list stop?',
      options: [
        { id: 'a', text: 'When the internal iterator reaches list.end() after the last node.' },
        { id: 'b', text: 'When x equals 0.' },
        { id: 'c', text: 'When x equals list.front().' },
        { id: 'd', text: 'It always stops after 1 node.' },
      ],
      answerId: 'a',
      explanation:
        'The range-for loop advances node by node until the iterator equals list.end() past the tail.',
    },
    {
      id: 'll-trav-q2',
      prompt: 'Why does taking const std::forward_list<int>& in traverse avoid modifying the list?',
      options: [
        { id: 'a', text: 'const prevents mutating elements or links while reading each node via iterator.' },
        { id: 'b', text: 'const makes traversal run in O(1) time.' },
        { id: 'c', text: 'const reverses the list first.' },
        { id: 'd', text: 'C++ forbids passing non-const lists to std::cout.' },
      ],
      answerId: 'a',
      explanation:
        'Passing by const reference avoids copying the list and guarantees traversal only reads node values.',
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
        'It visits all n nodes once in O(n) time using only one iterator state in O(1) extra space.',
    },
  ],
  insertion: [
    {
      id: 'll-ins-q1',
      prompt: 'What is the time complexity of inserting at index 0 with list.before_begin() and insert_after()?',
      options: [
        { id: 'a', text: 'O(1), because std::next(list.before_begin(), 0) takes zero steps and insert_after splices directly.' },
        { id: 'b', text: 'O(n), because all existing nodes must shift right.' },
        { id: 'c', text: 'O(log n).' },
        { id: 'd', text: 'O(n^2).' },
      ],
      answerId: 'a',
      explanation:
        'before_begin() already sits right before the head node, so inserting at index 0 needs no node traversal and runs in O(1) time.',
    },
    {
      id: 'll-ins-q2',
      prompt: 'Why does insertAt use std::next(list.before_begin(), index) before calling insert_after()?',
      options: [
        { id: 'a', text: 'insert_after inserts after the given iterator, so walking index steps from before_begin() lands on the predecessor.' },
        { id: 'b', text: 'before_begin() points to the last element.' },
        { id: 'c', text: 'std::next deletes every visited node.' },
        { id: 'd', text: 'insert_after inserts before index 0.' },
      ],
      answerId: 'a',
      explanation:
        'Because std::forward_list links only forward, insert_after needs the iterator immediately preceding the insertion point.',
    },
    {
      id: 'll-ins-q3',
      prompt: 'Why does std::forward_list provide insert_after() instead of insert()?',
      options: [
        { id: 'a', text: 'Without a prev pointer on each node, splicing only knows how to follow next from the predecessor.' },
        { id: 'b', text: 'Because insert() is reserved only for vectors.' },
        { id: 'c', text: 'To prevent inserting at the head.' },
        { id: 'd', text: 'Because forward_list cannot store integers.' },
      ],
      answerId: 'a',
      explanation:
        'Singly linked nodes lack a backward pointer, so inserting right after a known iterator avoids an extra scan for its predecessor.',
    },
  ],
  deletion: [
    {
      id: 'll-del-q1',
      prompt: 'How does deleteAt remove the head node (index == 0) using std::forward_list?',
      options: [
        { id: 'a', text: 'Shifts all later nodes left one slot.' },
        { id: 'b', text: 'Passes prev = list.before_begin() to list.erase_after(prev) in O(1) time.' },
        { id: 'c', text: 'Sets head data to 0.' },
        { id: 'd', text: 'Walks to the tail node first.' },
      ],
      answerId: 'b',
      explanation:
        'std::next(list.before_begin(), 0) stays at before_begin(), and erase_after(before_begin()) unlinks the head node in O(1) time.',
    },
    {
      id: 'll-del-q2',
      prompt: 'After walking prev = std::next(list.before_begin(), index), which node does list.erase_after(prev) remove?',
      options: [
        { id: 'a', text: 'The node immediately after prev (at position index).' },
        { id: 'b', text: 'The node pointed to by prev itself (at position index - 1).' },
        { id: 'c', text: 'Always the last node in the list.' },
        { id: 'd', text: 'Every node from index onward.' },
      ],
      answerId: 'a',
      explanation:
        'erase_after(prev) unlinks prev’s successor so prev now points past the removed node.',
    },
    {
      id: 'll-del-q3',
      prompt: 'Why must deleteAt check index < std::distance(list.begin(), list.end()) before calling erase_after()?',
      options: [
        { id: 'a', text: 'To ensure there actually is a node at position index (and the list is not empty).' },
        { id: 'b', text: 'To delete the tail twice.' },
        { id: 'c', text: 'Because std::distance reverses the list.' },
        { id: 'd', text: 'To insert a dummy node at the end.' },
      ],
      answerId: 'a',
      explanation:
        'If index >= size (including empty lists where size is 0), prev would sit on the tail with no successor to erase.',
    },
  ],
  searching: [
    {
      id: 'll-search-q1',
      prompt: 'Why does std::find on std::forward_list run in O(n) rather than O(log n)?',
      options: [
        { id: 'a', text: 'A singly linked list only supports forward iteration, not O(1) random jumps to a midpoint.' },
        { id: 'b', text: 'Linked lists cannot hold integers.' },
        { id: 'c', text: 'list.begin() cannot be compared to list.end().' },
        { id: 'd', text: 'std::find sorts the list first.' },
      ],
      answerId: 'a',
      explanation:
        'Without random-access iterators, std::find advances sequentially node by node from begin() toward end().',
    },
    {
      id: 'll-search-q2',
      prompt: 'If a list has duplicate matching values, which match does std::find return?',
      options: [
        { id: 'a', text: 'The iterator to the last match.' },
        { id: 'b', text: 'The iterator to the first match starting from list.begin().' },
        { id: 'c', text: 'list.end()' },
        { id: 'd', text: 'The sum of matching indices.' },
      ],
      answerId: 'b',
      explanation:
        'std::find walks forward from list.begin() and returns as soon as *it == target is true.',
    },
    {
      id: 'll-search-q3',
      prompt: 'What does search return when std::find reaches list.end() without finding target?',
      options: [
        { id: 'a', text: '0' },
        { id: 'b', text: 'nullptr' },
        { id: 'c', text: '-1' },
        { id: 'd', text: 'list length' },
      ],
      answerId: 'c',
      explanation:
        'The check if (it == list.end()) return -1 returns -1 to indicate the target is not in the list.',
    },
  ],
  reverse: [
    {
      id: 'll-rev-q1',
      prompt: 'What does list.reverse() change inside std::forward_list?',
      options: [
        { id: 'a', text: 'It flips all node links in place so the tail becomes the new front.' },
        { id: 'b', text: 'It sorts all elements in descending order.' },
        { id: 'c', text: 'It allocates a brand-new copy of every integer value in a vector.' },
        { id: 'd', text: 'It deletes every node and inserts them backward.' },
      ],
      answerId: 'a',
      explanation:
        'list.reverse() relinks existing nodes so every node points to its former predecessor in place.',
    },
    {
      id: 'll-rev-q2',
      prompt: 'While reversing a singly linked list in place, why must the next node be tracked before flipping cur->next?',
      options: [
        { id: 'a', text: 'Flipping cur->next backward first would lose access to the unreversed rest of the list.' },
        { id: 'b', text: 'To skip every other node.' },
        { id: 'c', text: 'Because forward_list stores elements backwards by default.' },
        { id: 'd', text: 'To check CAPACITY.' },
      ],
      answerId: 'a',
      explanation:
        'Saving the successor before overwriting cur->next backward keeps the remainder of the chain reachable.',
    },
    {
      id: 'll-rev-q3',
      prompt: 'What is the time and extra space complexity of list.reverse() on std::forward_list?',
      options: [
        { id: 'a', text: 'Time O(n), Space O(n)' },
        { id: 'b', text: 'Time O(n), Space O(1)' },
        { id: 'c', text: 'Time O(n^2), Space O(1)' },
        { id: 'd', text: 'Time O(1), Space O(1)' },
      ],
      answerId: 'b',
      explanation:
        'Reversing links in place visits each node once in O(n) time and uses O(1) extra pointer space.',
    },
  ],
}
