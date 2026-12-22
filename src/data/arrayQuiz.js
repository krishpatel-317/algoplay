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
  'linear-search': [
    {
      id: 'linear-q1',
      prompt: 'When does Linear Search stop early before reaching the end of the array?',
      options: [
        { id: 'a', text: 'As soon as it encounters an element larger than target.' },
        { id: 'b', text: 'Immediately when arr[i] == target is true.' },
        { id: 'c', text: 'After checking the middle index.' },
        { id: 'd', text: 'It never stops early; it always scans all n items.' },
      ],
      answerId: 'b',
      explanation:
        'Returning i as soon as arr[i] == target skips the remaining elements, giving O(1) best-case time when the target is at index 0.',
    },
    {
      id: 'linear-q2',
      prompt: 'What is the worst-case time complexity of Linear Search on n elements?',
      options: [
        { id: 'a', text: 'O(1)' },
        { id: 'b', text: 'O(log n)' },
        { id: 'c', text: 'O(n)' },
        { id: 'd', text: 'O(n log n)' },
      ],
      answerId: 'c',
      explanation:
        'If the target is at index n - 1 or not present at all, Linear Search checks every single element once.',
    },
    {
      id: 'linear-q3',
      prompt: 'Does Linear Search require the input array to be sorted first?',
      options: [
        { id: 'a', text: 'Yes, ascending order is mandatory.' },
        { id: 'b', text: 'Yes, descending order is mandatory.' },
        { id: 'c', text: 'No, it works on any array order.' },
        { id: 'd', text: 'Only when searching for negative numbers.' },
      ],
      answerId: 'c',
      explanation:
        'Because Linear Search checks every slot sequentially, it makes no assumptions about element ordering.',
    },
  ],
  'binary-search': [
    {
      id: 'binary-q1',
      prompt: 'Why must the array be sorted before running Binary Search?',
      options: [
        { id: 'a', text: 'So comparing arr[mid] with target guarantees which half can be safely discarded.' },
        { id: 'b', text: 'Because C++ cannot compute mid on unsorted arrays.' },
        { id: 'c', text: 'To make sure duplicates are removed automatically.' },
        { id: 'd', text: 'To reduce space complexity from O(n) to O(1).' },
      ],
      answerId: 'a',
      explanation:
        'In a sorted array, if arr[mid] < target, every element to the left of mid is also < target and can be ruled out without inspecting it.',
    },
    {
      id: 'binary-q2',
      prompt: 'Why is mid computed as low + (high - low) / 2 instead of (low + high) / 2?',
      options: [
        { id: 'a', text: 'It rounds up instead of down.' },
        { id: 'b', text: 'It prevents signed integer overflow when low + high exceeds INT_MAX.' },
        { id: 'c', text: 'It makes the loop run in O(1) time.' },
        { id: 'd', text: 'It handles negative indices.' },
      ],
      answerId: 'b',
      explanation:
        'Subtracting high - low keeps intermediate values within the array index range so adding low never overflows.',
    },
    {
      id: 'binary-q3',
      prompt: 'What happens in Binary Search when low > high?',
      options: [
        { id: 'a', text: 'low and high swap values and the search restarts.' },
        { id: 'b', text: 'The remaining search window is empty, so binarySearch returns -1.' },
        { id: 'c', text: 'It returns arr[low].' },
        { id: 'd', text: 'It falls back to Linear Search.' },
      ],
      answerId: 'b',
      explanation:
        'Once low crosses past high, zero candidate indices remain and the function returns -1 to indicate not found.',
    },
  ],
  'bubble-sort': [
    {
      id: 'bubble-q1',
      prompt: 'After the very first pass of Bubble Sort on n elements, which element is guaranteed to be in its final position?',
      options: [
        { id: 'a', text: 'The smallest element at index 0.' },
        { id: 'b', text: 'The largest element at index n - 1.' },
        { id: 'c', text: 'The median element at index n / 2.' },
        { id: 'd', text: 'No element is settled until the last pass.' },
      ],
      answerId: 'b',
      explanation:
        'Adjacent swaps push the largest element rightward all the way to the end of the unsorted region on each pass.',
    },
    {
      id: 'bubble-q2',
      prompt: 'What does the swapped flag optimize in Bubble Sort?',
      options: [
        { id: 'a', text: 'It reduces worst-case time from O(n^2) to O(n log n).' },
        { id: 'b', text: 'It exits early in O(n) time when a full pass makes zero swaps.' },
        { id: 'c', text: 'It removes duplicate elements automatically.' },
        { id: 'd', text: 'It avoids comparing arr[i] and arr[i + 1].' },
      ],
      answerId: 'b',
      explanation:
        'If an entire pass completes without a single swap, every adjacent pair is already in order, so breaking early gives O(n) best-case time.',
    },
    {
      id: 'bubble-q3',
      prompt: 'Why does the inner loop bound shrink to n - 1 - pass?',
      options: [
        { id: 'a', text: 'The last pass elements are already in their final sorted positions.' },
        { id: 'b', text: 'To skip index 0 on every pass.' },
        { id: 'c', text: 'Because Bubble Sort deletes one element per pass.' },
        { id: 'd', text: 'To prevent swapping equal elements.' },
      ],
      answerId: 'a',
      explanation:
        'Each completed pass settles one more element at the tail, so future passes do not need to re-check the sorted suffix.',
    },
  ],
  'selection-sort': [
    {
      id: 'selection-q1',
      prompt: 'How many swaps does Selection Sort perform at most across an array of n elements?',
      options: [
        { id: 'a', text: 'n^2 swaps' },
        { id: 'b', text: 'n - 1 swaps' },
        { id: 'c', text: 'n log n swaps' },
        { id: 'd', text: '0 swaps' },
      ],
      answerId: 'b',
      explanation:
        'Selection Sort scans for minIndex across the unsorted suffix and performs at most one swap per outer pass (n - 1 total).',
    },
    {
      id: 'selection-q2',
      prompt: 'What is Selection Sort’s best-case time complexity on an already sorted array?',
      options: [
        { id: 'a', text: 'O(1)' },
        { id: 'b', text: 'O(n)' },
        { id: 'c', text: 'O(n^2)' },
        { id: 'd', text: 'O(log n)' },
      ],
      answerId: 'c',
      explanation:
        'Selection Sort has no early-exit check; it still scans the entire remaining suffix in every pass to verify minIndex.',
    },
    {
      id: 'selection-q3',
      prompt: 'Why does the code check if (minIndex != i) before swapping?',
      options: [
        { id: 'a', text: 'To avoid a redundant self-swap when arr[i] is already the minimum.' },
        { id: 'b', text: 'Because std::swap throws an error when indices match.' },
        { id: 'c', text: 'To break out of the outer loop early.' },
        { id: 'd', text: 'To keep duplicate elements reversed.' },
      ],
      answerId: 'a',
      explanation:
        'If no smaller value was found after i, arr[i] is already in the right place so skipping std::swap saves a write.',
    },
  ],
  'insertion-sort': [
    {
      id: 'insertion-q1',
      prompt: 'In Insertion Sort, what does the loop while (j >= 0 && arr[j] > key) do?',
      options: [
        { id: 'a', text: 'Finds the maximum value in the unsorted suffix.' },
        { id: 'b', text: 'Shifts sorted elements larger than key one slot right to open key’s insertion spot.' },
        { id: 'c', text: 'Swaps arr[0] and arr[n - 1].' },
        { id: 'd', text: 'Splits the array into two halves.' },
      ],
      answerId: 'b',
      explanation:
        'Each element greater than key slides right by one position until j reaches -1 or an element <= key is found.',
    },
    {
      id: 'insertion-q2',
      prompt: 'Why is Insertion Sort fast—O(n) best-case—on nearly or already sorted arrays?',
      options: [
        { id: 'a', text: 'The inner while loop exits immediately on the first check for each i.' },
        { id: 'b', text: 'It uses binary search internally.' },
        { id: 'c', text: 'It skips the outer loop when n > 2.' },
        { id: 'd', text: 'It sorts using a temporary vector.' },
      ],
      answerId: 'a',
      explanation:
        'When arr[i - 1] <= key, the while condition is false right away, requiring only 1 comparison and 0 shifts per element.',
    },
    {
      id: 'insertion-q3',
      prompt: 'Why does the condition use arr[j] > key rather than arr[j] >= key?',
      options: [
        { id: 'a', text: 'Using > keeps equal elements in their original relative order (stable sort).' },
        { id: 'b', text: 'Using >= causes an infinite loop.' },
        { id: 'c', text: 'Using > eliminates all duplicates.' },
        { id: 'd', text: 'Both behave identically when duplicates exist.' },
      ],
      answerId: 'a',
      explanation:
        'Stopping when arr[j] == key leaves earlier equal values to the left of key, preserving stability.',
    },
  ],
  'merge-sort': [
    {
      id: 'merge-q1',
      prompt: 'Why does Merge Sort use O(n) extra space?',
      options: [
        { id: 'a', text: 'Because it creates a temporary buffer (temp) during merge before copying back.' },
        { id: 'b', text: 'Because it duplicates the input array before splitting.' },
        { id: 'c', text: 'Because recursion depth is O(n).' },
        { id: 'd', text: 'It uses O(1) extra space.' },
      ],
      answerId: 'a',
      explanation:
        'Merging two sorted subarrays in place is complex, so standard merge allocates a temporary vector up to size n and writes the merged order back.',
    },
    {
      id: 'merge-q2',
      prompt: 'What is Merge Sort’s worst-case time complexity?',
      options: [
        { id: 'a', text: 'O(n)' },
        { id: 'b', text: 'O(n log n)' },
        { id: 'c', text: 'O(n^2)' },
        { id: 'd', text: 'O(log n)' },
      ],
      answerId: 'b',
      explanation:
        'Splitting always halves the array in O(log n) levels and each level merges all n elements in O(n) work, guaranteeing O(n log n) even in the worst case.',
    },
    {
      id: 'merge-q3',
      prompt: 'Why does merge write arr[i] <= arr[j] ? arr[i++] : arr[j++] instead of <?',
      options: [
        { id: 'a', text: 'Taking from the left half on ties preserves stability for equal elements.' },
        { id: 'b', text: 'Because the right half is always larger.' },
        { id: 'c', text: 'To skip the second while loop.' },
        { id: 'd', text: 'To sort in descending order.' },
      ],
      answerId: 'a',
      explanation:
        'Preferring the left half when arr[i] == arr[j] keeps earlier equal elements ahead of later ones.',
    },
  ],
  'quick-sort': [
    {
      id: 'quick-q1',
      prompt: 'After partition(arr, low, high) finishes, what is true about the pivot at index p?',
      options: [
        { id: 'a', text: 'All items left of p are < pivot, all items right of p are >= pivot, and p is in its final place.' },
        { id: 'b', text: 'The entire array is completely sorted.' },
        { id: 'c', text: 'The pivot is always at the exact midpoint (low + high) / 2.' },
        { id: 'd', text: 'Only elements smaller than pivot moved; the pivot stayed at high.' },
      ],
      answerId: 'a',
      explanation:
        'Lomuto partition places every element < pivot before i and swaps the pivot into i, locking the pivot at its final sorted index.',
    },
    {
      id: 'quick-q2',
      prompt: 'Why does this quickSort implementation recurse on the smaller side first and loop on the larger side?',
      options: [
        { id: 'a', text: 'It guarantees O(log n) recursion stack depth even in the worst case.' },
        { id: 'b', text: 'It turns worst-case time complexity into O(n log n).' },
        { id: 'c', text: 'It avoids calling partition on single elements.' },
        { id: 'd', text: 'It makes Quick Sort a stable sorting algorithm.' },
      ],
      answerId: 'a',
      explanation:
        'Recursing only on the smaller partition ensures each stack frame halves the size at worst, bounding call stack space to O(log n).',
    },
    {
      id: 'quick-q3',
      prompt: 'When does Quick Sort hit its O(n^2) worst-case time with a last-element pivot?',
      options: [
        { id: 'a', text: 'When the array has an odd length.' },
        { id: 'b', text: 'When the array is already sorted or reverse sorted, producing maximally unbalanced partitions.' },
        { id: 'c', text: 'When the pivot lands near the middle every time.' },
        { id: 'd', text: 'Only when all elements are negative.' },
      ],
      answerId: 'b',
      explanation:
        'If the pivot is always the smallest or largest value, each partition shrinks the problem by only 1 element instead of half.',
    },
  ],
}
