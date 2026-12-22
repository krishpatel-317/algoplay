/**
 * Inline quiz questions for the four Array operations (3 per operation).
 */
export const ARRAY_QUIZ = {
  access: [
    {
      id: 'access-q1',
      prompt: 'Why is accessing an element by index in an array O(1) time?',
      options: [
        { id: 'a', text: 'Elements are stored in sorted order.' },
        { id: 'b', text: 'The memory address can be computed directly from base + index * element_size.' },
        { id: 'c', text: 'The CPU caches only the middle element.' },
        { id: 'd', text: 'It scans from index 0 until it reaches the target.' },
      ],
      answerId: 'b',
      explanation:
        'Contiguous memory lets the computer jump straight to base_address + index * element_size in constant time without walking earlier elements.',
    },
    {
      id: 'access-q2',
      prompt: 'For an array of size n = 5, which index range is valid for access?',
      options: [
        { id: 'a', text: '1 to 5' },
        { id: 'b', text: '0 to 5' },
        { id: 'c', text: '0 to 4' },
        { id: 'd', text: '-1 to 4' },
      ],
      answerId: 'c',
      explanation:
        'Arrays are 0-indexed, so valid slots run from 0 up to n - 1 (0 through 4 when n = 5). Index 5 is out of bounds.',
    },
    {
      id: 'access-q3',
      prompt: 'In accessAt(arr, n, index), what happens if index < 0 or index >= n?',
      options: [
        { id: 'a', text: 'It wraps around to the other end of the array.' },
        { id: 'b', text: 'It returns 0 silently.' },
        { id: 'c', text: 'It throws std::out_of_range.' },
        { id: 'd', text: 'It appends a new slot at index.' },
      ],
      answerId: 'c',
      explanation:
        'The bounds check guards against invalid memory reads by throwing std::out_of_range("bad index") before reading arr[index].',
    },
  ],
  insert: [
    {
      id: 'insert-q1',
      prompt: 'Why does the insertAt shift loop run backward from i = n down to index + 1?',
      options: [
        { id: 'a', text: 'To avoid overwriting elements before they are copied right.' },
        { id: 'b', text: 'Because C++ forbids incrementing loop variables.' },
        { id: 'c', text: 'To sort the array while inserting.' },
        { id: 'd', text: 'To shrink the array capacity by 1.' },
      ],
      answerId: 'a',
      explanation:
        'Shifting from right to left moves arr[n - 1] into the empty slot arr[n] first, keeping earlier values intact until their turn to move.',
    },
    {
      id: 'insert-q2',
      prompt: 'Which insertion index requires zero element shifts?',
      options: [
        { id: 'a', text: 'index = 0' },
        { id: 'b', text: 'index = n / 2' },
        { id: 'c', text: 'index = n (at the end)' },
        { id: 'd', text: 'Every insertion shifts at least one element.' },
      ],
      answerId: 'c',
      explanation:
        'When index == n, the condition i > index is false on the first check, so the value is written directly into arr[n] in O(1) time.',
    },
    {
      id: 'insert-q3',
      prompt: 'What is the worst-case time complexity of inserting into a non-full array of size n?',
      options: [
        { id: 'a', text: 'O(1)' },
        { id: 'b', text: 'O(log n)' },
        { id: 'c', text: 'O(n)' },
        { id: 'd', text: 'O(n^2)' },
      ],
      answerId: 'c',
      explanation:
        'Inserting at index 0 must shift all n existing elements one slot to the right, which takes O(n) steps.',
    },
  ],
  delete: [
    {
      id: 'delete-q1',
      prompt: 'In deleteAt(arr, n, index), which direction do elements shift after index?',
      options: [
        { id: 'a', text: 'Left: arr[i] = arr[i + 1] from index up to n - 2.' },
        { id: 'b', text: 'Right: arr[i] = arr[i - 1] from n down to index.' },
        { id: 'c', text: 'Only the last element swaps with index.' },
        { id: 'd', text: 'No elements move; the slot stays blank.' },
      ],
      answerId: 'a',
      explanation:
        'Moving left fills the deleted slot immediately and keeps the remaining elements contiguous without gaps.',
    },
    {
      id: 'delete-q2',
      prompt: 'What happens when you delete the last valid element at index = n - 1?',
      options: [
        { id: 'a', text: 'All n - 1 elements shift right.' },
        { id: 'b', text: 'Zero shifts happen; n is simply decremented by 1.' },
        { id: 'c', text: 'deleteAt returns false.' },
        { id: 'd', text: 'Index n - 1 becomes negative.' },
      ],
      answerId: 'b',
      explanation:
        'The loop condition i < n - 1 is false when index == n - 1, so no shifts run and --n logically removes the final slot in O(1) time.',
    },
    {
      id: 'delete-q3',
      prompt: 'Why is deleting at index 0 an O(n) operation?',
      options: [
        { id: 'a', text: 'Finding index 0 requires scanning from the end.' },
        { id: 'b', text: 'Every remaining element from index 1 to n - 1 must shift left by one slot.' },
        { id: 'c', text: 'Memory must be reallocated twice.' },
        { id: 'd', text: 'Decrementing n takes linear time.' },
      ],
      answerId: 'b',
      explanation:
        'Deleting the first element forces all n - 1 trailing elements to move left one position to close the gap.',
    },
  ],
  traverse: [
    {
      id: 'traverse-q1',
      prompt: 'What is the time complexity of traversing an array of n elements?',
      options: [
        { id: 'a', text: 'O(1)' },
        { id: 'b', text: 'O(log n)' },
        { id: 'c', text: 'O(n)' },
        { id: 'd', text: 'O(n log n)' },
      ],
      answerId: 'c',
      explanation:
        'Traversal visits each of the n elements once in a single loop, so work grows linearly with n.',
    },
    {
      id: 'traverse-q2',
      prompt: 'Why does traverse(arr, n) require O(1) extra space?',
      options: [
        { id: 'a', text: 'It allocates a copy of the array of size n.' },
        { id: 'b', text: 'It only uses a single loop counter variable i regardless of n.' },
        { id: 'c', text: 'It deletes each element after printing it.' },
        { id: 'd', text: 'It stores visited elements in a stack.' },
      ],
      answerId: 'b',
      explanation:
        'Only a constant amount of memory (the index variable i) is needed during the loop, no matter how large n is.',
    },
    {
      id: 'traverse-q3',
      prompt: 'What happens in traverse(arr, n) when n = 0?',
      options: [
        { id: 'a', text: 'It prints arr[0] once and then stops.' },
        { id: 'b', text: 'It runs an infinite loop.' },
        { id: 'c', text: 'The condition i < 0 is false immediately, so zero elements are printed.' },
        { id: 'd', text: 'It throws std::out_of_range.' },
      ],
      answerId: 'c',
      explanation:
        'At i = 0, 0 < 0 evaluates to false before entering the loop body, safely visiting 0 elements.',
    },
  ],
}
