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
      prompt: 'In accessAt(v, index), what happens if index is negative or >= v.size()?',
      options: [
        { id: 'a', text: 'It wraps around to the other end of the vector.' },
        { id: 'b', text: 'It returns 0 silently.' },
        { id: 'c', text: 'v.at(index) throws std::out_of_range.' },
        { id: 'd', text: 'It appends a new slot at index.' },
      ],
      answerId: 'c',
      explanation:
        'Unlike v[index], std::vector::at(index) performs bounds checking and throws std::out_of_range on invalid indices.',
    },
  ],
  insert: [
    {
      id: 'insert-q1',
      prompt: 'When calling v.insert(v.begin() + index, value), why must elements from index onward shift right?',
      options: [
        { id: 'a', text: 'To open a contiguous slot at index without overwriting existing values.' },
        { id: 'b', text: 'Because std::vector elements are stored unsorted by address.' },
        { id: 'c', text: 'To sort the vector while inserting.' },
        { id: 'd', text: 'To shrink the vector capacity by 1.' },
      ],
      answerId: 'a',
      explanation:
        'Vectors keep elements contiguous in memory, so v.insert() shifts later elements right from the back forward to make room.',
    },
    {
      id: 'insert-q2',
      prompt: 'Which insertion index requires zero element shifts in v.insert()?',
      options: [
        { id: 'a', text: 'index = 0' },
        { id: 'b', text: 'index = v.size() / 2' },
        { id: 'c', text: 'index = v.size() (at the end)' },
        { id: 'd', text: 'Every insertion shifts at least one element.' },
      ],
      answerId: 'c',
      explanation:
        'Inserting at v.end() (index == v.size()) places the new value after the last element with zero shifts (amortized O(1)).',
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
      prompt: 'Inside v.erase(v.begin() + index), which direction do elements after index shift?',
      options: [
        { id: 'a', text: 'Left by one slot, keeping remaining elements contiguous.' },
        { id: 'b', text: 'Right by one slot.' },
        { id: 'c', text: 'Only the last element swaps with index.' },
        { id: 'd', text: 'No elements move; the slot stays blank.' },
      ],
      answerId: 'a',
      explanation:
        'Erasing at index shifts elements from index + 1..end one position left so the vector stays contiguous with no gaps.',
    },
    {
      id: 'delete-q2',
      prompt: 'What happens when v.erase() removes the last element at index = v.size() - 1?',
      options: [
        { id: 'a', text: 'All earlier elements shift right.' },
        { id: 'b', text: 'Zero shifts happen; the vector size simply decreases by 1 in O(1) time.' },
        { id: 'c', text: 'deleteAt returns false.' },
        { id: 'd', text: 'Index v.size() - 1 becomes negative.' },
      ],
      answerId: 'b',
      explanation:
        'Nothing follows the last element, so erasing the back item takes O(1) time with zero left shifts.',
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
      prompt: 'Why does for (int x : v) require only O(1) extra space?',
      options: [
        { id: 'a', text: 'It allocates a copy of the whole vector of size n.' },
        { id: 'b', text: 'It only holds one loop element x and iterator state regardless of n.' },
        { id: 'c', text: 'It deletes each element after printing it.' },
        { id: 'd', text: 'It stores visited elements in a stack.' },
      ],
      answerId: 'b',
      explanation:
        'A range-based for loop steps through v using a constant amount of temporary state, independent of vector size n.',
    },
    {
      id: 'traverse-q3',
      prompt: 'What happens in for (int x : v) when the vector v is empty?',
      options: [
        { id: 'a', text: 'It prints v[0] once and then stops.' },
        { id: 'b', text: 'It runs an infinite loop.' },
        { id: 'c', text: 'v.begin() == v.end(), so the loop body runs zero times.' },
        { id: 'd', text: 'It throws std::out_of_range.' },
      ],
      answerId: 'c',
      explanation:
        'For an empty vector, begin() equals end(), so the range-for loop finishes immediately without printing.',
    },
  ],
  'linear-search': [
    {
      id: 'linear-q1',
      prompt: 'When does std::find(v.begin(), v.end(), target) stop scanning early?',
      options: [
        { id: 'a', text: 'As soon as it encounters an element larger than target.' },
        { id: 'b', text: 'Immediately at the first iterator position where *it == target.' },
        { id: 'c', text: 'After checking the middle index.' },
        { id: 'd', text: 'It never stops early; it always scans to v.end().' },
      ],
      answerId: 'b',
      explanation:
        'std::find walks sequentially and returns the first iterator matching target, giving O(1) best-case time if target is at v[0].',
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
      prompt: 'Why must v be sorted before calling std::lower_bound(v.begin(), v.end(), target)?',
      options: [
        { id: 'a', text: 'So comparing the midpoint against target guarantees which half can be safely discarded.' },
        { id: 'b', text: 'Because C++ iterators cannot advance on unsorted vectors.' },
        { id: 'c', text: 'To make sure duplicates are removed automatically.' },
        { id: 'd', text: 'To reduce space complexity from O(n) to O(1).' },
      ],
      answerId: 'a',
      explanation:
        'Sorted order guarantees that checking the middle element rules out either the entire left or right half in logarithmic time.',
    },
    {
      id: 'binary-q2',
      prompt: 'Why does binarySearch still check if (it == v.end() || *it != target) after std::lower_bound?',
      options: [
        { id: 'a', text: 'Because std::lower_bound returns the first element >= target, which may differ from target or be v.end().' },
        { id: 'b', text: 'Because std::lower_bound sorts the vector as a side effect.' },
        { id: 'c', text: 'To make the search run in O(1) time.' },
        { id: 'd', text: 'Because iterators return -1 when dereferenced.' },
      ],
      answerId: 'a',
      explanation:
        'If target is absent, lower_bound points either to the first value greater than target or to v.end()—so *it != target catches absent values.',
    },
    {
      id: 'binary-q3',
      prompt: 'What does int(it - v.begin()) compute once *it == target is confirmed?',
      options: [
        { id: 'a', text: 'The value stored at *it.' },
        { id: 'b', text: 'The 0-based index of the found element.' },
        { id: 'c', text: 'The capacity of the vector.' },
        { id: 'd', text: 'Always -1.' },
      ],
      answerId: 'b',
      explanation:
        'Subtracting two random-access vector iterators gives the element distance (0-based index) from the start of v.',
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
