/**
 * Code snippets keyed by topic > operation > language.
 * Normal pages show standard C++ library containers/algorithms;
 * "Using Array", Circular Queue, and Sorting pages keep manual implementations.
 */
export const CODE_SNIPPETS = {
  array: {
    access: {
      cpp: {
        label: 'C++',
        lines: [
          { key: 'include', text: '#include <vector>' },
          { key: 'signature', text: 'int accessAt(const std::vector<int>& v, int index) {' },
          { key: 'return', text: '    return v.at(index);   // throws if index is invalid' },
          { key: 'close', text: '}' },
        ],
      },
    },
    insert: {
      cpp: {
        label: 'C++',
        lines: [
          { key: 'include', text: '#include <vector>' },
          { key: 'cap-note', text: '// Capacity limit 10 added by AlgoPlay; std::vector grows dynamically.' },
          { key: 'signature', text: 'bool insertAt(std::vector<int>& v, int index, int value) {' },
          { key: 'bounds', text: '    if (v.size() >= 10 || index < 0 || index > (int)v.size()) return false;' },
          { key: 'call-insert', text: '    v.insert(v.begin() + index, value);' },
          { key: 'return', text: '    return true;' },
          { key: 'close', text: '}' },
        ],
      },
    },
    delete: {
      cpp: {
        label: 'C++',
        lines: [
          { key: 'include', text: '#include <vector>' },
          { key: 'signature', text: 'bool deleteAt(std::vector<int>& v, int index) {' },
          { key: 'bounds', text: '    if (index < 0 || index >= (int)v.size()) return false;' },
          { key: 'call-erase', text: '    v.erase(v.begin() + index);' },
          { key: 'return', text: '    return true;' },
          { key: 'close', text: '}' },
        ],
      },
    },
    traverse: {
      cpp: {
        label: 'C++',
        lines: [
          { key: 'include-io', text: '#include <iostream>' },
          { key: 'include-vec', text: '#include <vector>' },
          { key: 'signature', text: 'void traverse(const std::vector<int>& v) {' },
          { key: 'loop', text: '    for (int x : v)' },
          { key: 'print', text: "        std::cout << x << ' ';" },
          { key: 'close', text: '}' },
        ],
      },
    },
    'linear-search': {
      cpp: {
        label: 'C++',
        lines: [
          { key: 'include-alg', text: '#include <algorithm>' },
          { key: 'include-vec', text: '#include <vector>' },
          { key: 'signature', text: 'int linearSearch(const std::vector<int>& v, int target) {' },
          { key: 'call-find', text: '    auto it = std::find(v.begin(), v.end(), target);' },
          { key: 'return', text: '    return it == v.end() ? -1 : int(it - v.begin());' },
          { key: 'close', text: '}' },
        ],
      },
    },
    'binary-search': {
      cpp: {
        label: 'C++',
        lines: [
          { key: 'include-alg', text: '#include <algorithm>' },
          { key: 'include-vec', text: '#include <vector>' },
          { key: 'signature', text: 'int binarySearch(const std::vector<int>& v, int target) {   // v must be sorted' },
          { key: 'call-lower-bound', text: '    auto it = std::lower_bound(v.begin(), v.end(), target);' },
          { key: 'check', text: '    if (it == v.end() || *it != target) return -1;' },
          { key: 'return', text: '    return int(it - v.begin());' },
          { key: 'close', text: '}' },
        ],
      },
    },
    'bubble-sort': {
      cpp: {
        label: 'C++',
        lines: [
          { key: 'include', text: '#include <utility>' },
          { key: 'signature', text: 'void bubbleSort(int arr[], int n) {' },
          { key: 'outer-loop', text: '    for (int pass = 0; pass < n - 1; ++pass) {' },
          { key: 'reset-swapped', text: '        bool swapped = false;' },
          { key: 'inner-loop', text: '        for (int i = 0; i < n - 1 - pass; ++i) {' },
          { key: 'compare', text: '            if (arr[i] > arr[i + 1]) {' },
          { key: 'swap', text: '                std::swap(arr[i], arr[i + 1]);' },
          { key: 'set-swapped', text: '                swapped = true;' },
          { key: 'end-if', text: '            }' },
          { key: 'end-inner', text: '        }' },
          { key: 'early-exit', text: '        if (!swapped) break;' },
          { key: 'end-outer', text: '    }' },
          { key: 'close', text: '}' },
        ],
      },
    },
    'selection-sort': {
      cpp: {
        label: 'C++',
        lines: [
          { key: 'include', text: '#include <utility>' },
          { key: 'signature', text: 'void selectionSort(int arr[], int n) {' },
          { key: 'outer-loop', text: '    for (int i = 0; i < n - 1; ++i) {' },
          { key: 'init-min', text: '        int minIndex = i;' },
          { key: 'inner-loop', text: '        for (int j = i + 1; j < n; ++j)' },
          { key: 'compare', text: '            if (arr[j] < arr[minIndex]) minIndex = j;' },
          { key: 'swap', text: '        if (minIndex != i) std::swap(arr[i], arr[minIndex]);' },
          { key: 'end-outer', text: '    }' },
          { key: 'close', text: '}' },
        ],
      },
    },
    'insertion-sort': {
      cpp: {
        label: 'C++',
        lines: [
          { key: 'signature', text: 'void insertionSort(int arr[], int n) {' },
          { key: 'outer-loop', text: '    for (int i = 1; i < n; ++i) {' },
          { key: 'pick-key', text: '        int key = arr[i];' },
          { key: 'init-j', text: '        int j = i - 1;' },
          { key: 'while-cond', text: '        while (j >= 0 && arr[j] > key) {' },
          { key: 'shift', text: '            arr[j + 1] = arr[j];' },
          { key: 'dec-j', text: '            --j;' },
          { key: 'end-while', text: '        }' },
          { key: 'insert-key', text: '        arr[j + 1] = key;' },
          { key: 'end-outer', text: '    }' },
          { key: 'close', text: '}' },
        ],
      },
    },
    'merge-sort': {
      cpp: {
        label: 'C++',
        lines: [
          { key: 'include', text: '#include <vector>' },
          { key: 'merge-sig', text: 'void merge(int arr[], int low, int mid, int high) {' },
          { key: 'temp-init', text: '    std::vector<int> temp;' },
          { key: 'merge-ptrs', text: '    int i = low, j = mid + 1;' },
          { key: 'merge-both-cond', text: '    while (i <= mid && j <= high)' },
          { key: 'merge-both-push', text: '        temp.push_back(arr[i] <= arr[j] ? arr[i++] : arr[j++]);' },
          { key: 'merge-left', text: '    while (i <= mid) temp.push_back(arr[i++]);' },
          { key: 'merge-right', text: '    while (j <= high) temp.push_back(arr[j++]);' },
          { key: 'copy-loop', text: '    for (int k = 0; k < (int)temp.size(); ++k)' },
          { key: 'copy-write', text: '        arr[low + k] = temp[k];' },
          { key: 'merge-close', text: '}' },
          { key: 'blank', text: '' },
          { key: 'sort-sig', text: 'void mergeSort(int arr[], int low, int high) {' },
          { key: 'base-case', text: '    if (low >= high) return;' },
          { key: 'split-mid', text: '    int mid = low + (high - low) / 2;' },
          { key: 'recurse-left', text: '    mergeSort(arr, low, mid);' },
          { key: 'recurse-right', text: '    mergeSort(arr, mid + 1, high);' },
          { key: 'call-merge', text: '    merge(arr, low, mid, high);' },
          { key: 'sort-close', text: '}' },
        ],
      },
    },
    'quick-sort': {
      cpp: {
        label: 'C++',
        lines: [
          { key: 'include', text: '#include <utility>' },
          { key: 'part-sig', text: 'int partition(int arr[], int low, int high) {' },
          { key: 'pick-pivot', text: '    int pivot = arr[high];' },
          { key: 'init-i', text: '    int i = low;' },
          { key: 'part-loop', text: '    for (int j = low; j < high; ++j)' },
          { key: 'part-compare-swap', text: '        if (arr[j] < pivot) std::swap(arr[i++], arr[j]);' },
          { key: 'place-pivot', text: '    std::swap(arr[i], arr[high]);' },
          { key: 'part-return', text: '    return i;' },
          { key: 'part-close', text: '}' },
          { key: 'blank', text: '' },
          { key: 'qs-sig', text: 'void quickSort(int arr[], int low, int high) {' },
          { key: 'qs-while', text: '    while (low < high) {' },
          { key: 'qs-partition', text: '        int p = partition(arr, low, high);' },
          { key: 'qs-branch', text: '        if (p - low < high - p) {' },
          { key: 'qs-recurse-left', text: '            quickSort(arr, low, p - 1);' },
          { key: 'qs-tail-right', text: '            low = p + 1;' },
          { key: 'qs-else', text: '        } else {' },
          { key: 'qs-recurse-right', text: '            quickSort(arr, p + 1, high);' },
          { key: 'qs-tail-left', text: '            high = p - 1;' },
          { key: 'qs-end-if', text: '        }' },
          { key: 'qs-end-while', text: '    }' },
          { key: 'qs-close', text: '}' },
        ],
      },
    },
  },
  stack: buildStackSnippets(),
  queue: buildQueueSnippets(),
  linkedList: buildLinkedListSnippets(),
}

function buildStackSnippets() {
  const stdInclude = [{ key: 'include-stack', text: '#include <stack>' }]
  const stdCapacity = [
    { key: 'decl-capacity', text: 'const int CAPACITY = 5; // capacity limit added by AlgoPlay; std::stack grows dynamically' },
  ]
  const stdPush = [
    { key: 'push-sig', text: 'bool push(std::stack<int>& s, int value) {' },
    { key: 'push-check', text: '    if (s.size() == CAPACITY) return false;' },
    { key: 'push-write', text: '    s.push(value);' },
    { key: 'push-return', text: '    return true;' },
    { key: 'push-close', text: '}' },
  ]
  const stdPop = [
    { key: 'pop-sig', text: 'bool pop(std::stack<int>& s, int& removed) {' },
    { key: 'pop-check', text: '    if (s.empty()) return false;' },
    { key: 'pop-read', text: '    removed = s.top();' },
    { key: 'pop-pop', text: '    s.pop();' },
    { key: 'pop-return', text: '    return true;' },
    { key: 'pop-close', text: '}' },
  ]
  const stdPeek = [
    { key: 'peek-sig', text: 'bool peek(const std::stack<int>& s, int& value) {' },
    { key: 'peek-check', text: '    if (s.empty()) return false;' },
    { key: 'peek-read', text: '    value = s.top();' },
    { key: 'peek-return', text: '    return true;' },
    { key: 'peek-close', text: '}' },
  ]
  const stdIsEmpty = [
    { key: 'isEmpty-fn', text: 'bool isEmpty(const std::stack<int>& s) { return s.empty(); }' },
  ]
  const stdIsFull = [
    { key: 'isFull-fn', text: 'bool isFull(const std::stack<int>& s) { return s.size() == CAPACITY; }' },
  ]

  const composeStd = (withCapacity, ...blocks) => {
    const lines = [...stdInclude]
    if (withCapacity) {
      lines.push(...stdCapacity)
    }
    blocks.forEach((block, idx) => {
      lines.push({ key: `blank-${idx}`, text: '' })
      lines.push(...block)
    })
    return { label: 'C++', lines }
  }

  // Manual class Stack for Using Array
  const header = [
    { key: 'class-open', text: 'class Stack {' },
    { key: 'decl-capacity', text: '    static const int CAPACITY = 5;' },
    { key: 'decl-data', text: '    int data[CAPACITY];' },
    { key: 'decl-top', text: '    int top = -1;' },
    { key: 'blank-public', text: '' },
    { key: 'public', text: 'public:' },
  ]
  const isEmpty = [
    { key: 'isEmpty-sig', text: '    bool isEmpty() const {' },
    { key: 'isEmpty-body', text: '        return top == -1;' },
    { key: 'isEmpty-close', text: '    }' },
  ]
  const isFull = [
    { key: 'isFull-sig', text: '    bool isFull() const {' },
    { key: 'isFull-body', text: '        return top == CAPACITY - 1;' },
    { key: 'isFull-close', text: '    }' },
  ]
  const push = [
    { key: 'push-sig', text: '    bool push(int value) {' },
    { key: 'push-check', text: '        if (isFull()) return false;   // overflow' },
    { key: 'push-write', text: '        data[++top] = value;' },
    { key: 'push-return', text: '        return true;' },
    { key: 'push-close', text: '    }' },
  ]
  const pop = [
    { key: 'pop-sig', text: '    bool pop(int& removed) {' },
    { key: 'pop-check', text: '        if (isEmpty()) return false;  // underflow' },
    { key: 'pop-read', text: '        removed = data[top--];' },
    { key: 'pop-return', text: '        return true;' },
    { key: 'pop-close', text: '    }' },
  ]
  const peek = [
    { key: 'peek-sig', text: '    bool peek(int& value) const {' },
    { key: 'peek-check', text: '        if (isEmpty()) return false;' },
    { key: 'peek-read', text: '        value = data[top];' },
    { key: 'peek-return', text: '        return true;' },
    { key: 'peek-close', text: '    }' },
  ]
  const footer = [{ key: 'class-close', text: '};' }]

  const composeManual = (...blocks) => {
    const lines = [...header]
    blocks.forEach((block, idx) => {
      if (idx > 0) lines.push({ key: `blank-${idx}`, text: '' })
      lines.push(...block)
    })
    lines.push(...footer)
    return { label: 'C++', lines }
  }

  return {
    'push-pop': { cpp: composeStd(true, stdPush, stdPop) },
    peek: { cpp: composeStd(false, stdPeek) },
    'is-empty': { cpp: composeStd(false, stdIsEmpty) },
    'is-full': { cpp: composeStd(true, stdIsFull) },
    'using-array': { cpp: composeManual(isEmpty, isFull, push, pop, peek) },
  }
}

function buildQueueSnippets() {
  const stdInclude = [{ key: 'include-queue', text: '#include <queue>' }]
  const stdCapacity = [
    { key: 'decl-capacity', text: 'const int CAPACITY = 5; // capacity limit added by AlgoPlay; std::queue grows dynamically' },
  ]
  const stdEnqueue = [
    { key: 'enqueue-sig', text: 'bool enqueue(std::queue<int>& q, int value) {' },
    { key: 'enqueue-check', text: '    if (q.size() == CAPACITY) return false;' },
    { key: 'enqueue-write', text: '    q.push(value);' },
    { key: 'enqueue-return', text: '    return true;' },
    { key: 'enqueue-close', text: '}' },
  ]
  const stdDequeue = [
    { key: 'dequeue-sig', text: 'bool dequeue(std::queue<int>& q, int& removed) {' },
    { key: 'dequeue-check', text: '    if (q.empty()) return false;' },
    { key: 'dequeue-read', text: '    removed = q.front();' },
    { key: 'dequeue-pop', text: '    q.pop();' },
    { key: 'dequeue-return', text: '    return true;' },
    { key: 'dequeue-close', text: '}' },
  ]
  const stdPeek = [
    { key: 'peek-sig', text: 'bool peekFront(const std::queue<int>& q, int& value) {' },
    { key: 'peek-check', text: '    if (q.empty()) return false;' },
    { key: 'peek-read', text: '    value = q.front();' },
    { key: 'peek-return', text: '    return true;' },
    { key: 'peek-close', text: '}' },
  ]
  const stdIsEmpty = [
    { key: 'isEmpty-fn', text: 'bool isEmpty(const std::queue<int>& q) { return q.empty(); }' },
  ]
  const stdIsFull = [
    { key: 'isFull-fn', text: 'bool isFull(const std::queue<int>& q) { return q.size() == CAPACITY; }' },
  ]

  const composeStd = (withCapacity, ...blocks) => {
    const lines = [...stdInclude]
    if (withCapacity) {
      lines.push(...stdCapacity)
    }
    blocks.forEach((block, idx) => {
      lines.push({ key: `blank-${idx}`, text: '' })
      lines.push(...block)
    })
    return { label: 'C++', lines }
  }

  // Manual classes for Using Array and Circular Queue
  const linearHeader = [
    { key: 'class-open', text: 'class LinearQueue {' },
    { key: 'decl-capacity', text: '    static const int CAPACITY = 5;' },
    { key: 'decl-data', text: '    int data[CAPACITY];' },
    { key: 'decl-front', text: '    int front = 0;' },
    { key: 'decl-rear', text: '    int rear = -1;' },
    { key: 'blank-public', text: '' },
    { key: 'public', text: 'public:' },
  ]
  const linearIsEmpty = [
    { key: 'isEmpty-sig', text: '    bool isEmpty() const {' },
    { key: 'isEmpty-body', text: '        return front > rear;' },
    { key: 'isEmpty-close', text: '    }' },
  ]
  const linearIsFull = [
    { key: 'isFull-sig', text: '    bool isFull() const {' },
    { key: 'isFull-body', text: '        return rear == CAPACITY - 1;' },
    { key: 'isFull-close', text: '    }' },
  ]
  const linearEnqueue = [
    { key: 'enqueue-sig', text: '    bool enqueue(int value) {' },
    { key: 'enqueue-check', text: '        if (isFull()) return false;' },
    { key: 'enqueue-write', text: '        data[++rear] = value;' },
    { key: 'enqueue-return', text: '        return true;' },
    { key: 'enqueue-close', text: '    }' },
  ]
  const linearDequeue = [
    { key: 'dequeue-sig', text: '    bool dequeue(int& removed) {' },
    { key: 'dequeue-check', text: '        if (isEmpty()) return false;' },
    { key: 'dequeue-read', text: '        removed = data[front++];' },
    { key: 'dequeue-reset', text: '        if (isEmpty()) { front = 0; rear = -1; }' },
    { key: 'dequeue-return', text: '        return true;' },
    { key: 'dequeue-close', text: '    }' },
  ]
  const linearPeek = [
    { key: 'peek-sig', text: '    bool peekFront(int& value) const {' },
    { key: 'peek-check', text: '        if (isEmpty()) return false;' },
    { key: 'peek-read', text: '        value = data[front];' },
    { key: 'peek-return', text: '        return true;' },
    { key: 'peek-close', text: '    }' },
  ]

  const circularHeader = [
    { key: 'class-open', text: 'class CircularQueue {' },
    { key: 'decl-capacity', text: '    static const int CAPACITY = 5;' },
    { key: 'decl-data', text: '    int data[CAPACITY];' },
    { key: 'decl-front', text: '    int front = 0;' },
    { key: 'decl-count', text: '    int count = 0;' },
    { key: 'blank-public', text: '' },
    { key: 'public', text: 'public:' },
  ]
  const circularIsEmpty = [
    { key: 'isEmpty-sig', text: '    bool isEmpty() const {' },
    { key: 'isEmpty-body', text: '        return count == 0;' },
    { key: 'isEmpty-close', text: '    }' },
  ]
  const circularIsFull = [
    { key: 'isFull-sig', text: '    bool isFull() const {' },
    { key: 'isFull-body', text: '        return count == CAPACITY;' },
    { key: 'isFull-close', text: '    }' },
  ]
  const circularEnqueue = [
    { key: 'enqueue-sig', text: '    bool enqueue(int value) {' },
    { key: 'enqueue-check', text: '        if (isFull()) return false;' },
    { key: 'enqueue-rear', text: '        int rear = (front + count) % CAPACITY;' },
    { key: 'enqueue-write', text: '        data[rear] = value;' },
    { key: 'enqueue-count', text: '        ++count;' },
    { key: 'enqueue-return', text: '        return true;' },
    { key: 'enqueue-close', text: '    }' },
  ]
  const circularDequeue = [
    { key: 'dequeue-sig', text: '    bool dequeue(int& removed) {' },
    { key: 'dequeue-check', text: '        if (isEmpty()) return false;' },
    { key: 'dequeue-read', text: '        removed = data[front];' },
    { key: 'dequeue-front', text: '        front = (front + 1) % CAPACITY;' },
    { key: 'dequeue-count', text: '        --count;' },
    { key: 'dequeue-return', text: '        return true;' },
    { key: 'dequeue-close', text: '    }' },
  ]

  const footer = [{ key: 'class-close', text: '};' }]

  const composeManual = (header, ...blocks) => {
    const lines = [...header]
    blocks.forEach((block, idx) => {
      if (idx > 0) lines.push({ key: `blank-${idx}`, text: '' })
      lines.push(...block)
    })
    lines.push(...footer)
    return { label: 'C++', lines }
  }

  return {
    'enqueue-dequeue': { cpp: composeStd(true, stdEnqueue, stdDequeue) },
    'peek-front': { cpp: composeStd(false, stdPeek) },
    'is-empty': { cpp: composeStd(false, stdIsEmpty) },
    'is-full': { cpp: composeStd(true, stdIsFull) },
    'single-ended': { cpp: composeStd(true, stdEnqueue, stdDequeue) },
    circular: {
      cpp: composeManual(
        circularHeader,
        circularIsEmpty,
        circularIsFull,
        circularEnqueue,
        circularDequeue,
      ),
    },
    'using-array': {
      cpp: composeManual(
        linearHeader,
        linearIsEmpty,
        linearIsFull,
        linearEnqueue,
        linearDequeue,
        linearPeek,
      ),
    },
  }
}

function buildLinkedListSnippets() {
  const traverseLines = [
    { key: 'include-fl', text: '#include <forward_list>' },
    { key: 'include-io', text: '#include <iostream>' },
    { key: 'blank-1', text: '' },
    { key: 'trav-sig', text: 'void traverse(const std::forward_list<int>& list) {' },
    { key: 'trav-loop', text: '    for (int x : list)' },
    { key: 'trav-print', text: "        std::cout << x << ' ';" },
    { key: 'trav-close', text: '}' },
  ]

  const searchLines = [
    { key: 'include-alg', text: '#include <algorithm>' },
    { key: 'include-fl', text: '#include <forward_list>' },
    { key: 'include-it', text: '#include <iterator>' },
    { key: 'blank-1', text: '' },
    { key: 'search-sig', text: 'int search(const std::forward_list<int>& list, int target) {' },
    { key: 'search-find', text: '    auto it = std::find(list.begin(), list.end(), target);' },
    { key: 'search-check', text: '    if (it == list.end()) return -1;' },
    { key: 'search-return', text: '    return (int)std::distance(list.begin(), it);' },
    { key: 'search-close', text: '}' },
  ]

  const insertLines = [
    { key: 'include-fl', text: '#include <forward_list>' },
    { key: 'include-it', text: '#include <iterator>' },
    { key: 'blank-1', text: '' },
    { key: 'ins-sig', text: 'bool insertAt(std::forward_list<int>& list, int index, int value) {' },
    { key: 'ins-bounds', text: '    if (index < 0 || index > std::distance(list.begin(), list.end())) return false;' },
    { key: 'ins-prev', text: '    auto prev = std::next(list.before_begin(), index);' },
    { key: 'ins-call', text: '    list.insert_after(prev, value);' },
    { key: 'ins-return', text: '    return true;' },
    { key: 'ins-close', text: '}' },
  ]

  const deleteLines = [
    { key: 'include-fl', text: '#include <forward_list>' },
    { key: 'include-it', text: '#include <iterator>' },
    { key: 'blank-1', text: '' },
    { key: 'del-sig', text: 'bool deleteAt(std::forward_list<int>& list, int index) {' },
    { key: 'del-bounds', text: '    if (index < 0 || index >= std::distance(list.begin(), list.end())) return false;' },
    { key: 'del-prev', text: '    auto prev = std::next(list.before_begin(), index);' },
    { key: 'del-call', text: '    list.erase_after(prev);' },
    { key: 'del-return', text: '    return true;' },
    { key: 'del-close', text: '}' },
  ]

  const reverseLines = [
    { key: 'include-fl', text: '#include <forward_list>' },
    { key: 'blank-1', text: '' },
    { key: 'rev-sig', text: 'void reverseList(std::forward_list<int>& list) {' },
    { key: 'rev-call', text: '    list.reverse();' },
    { key: 'rev-close', text: '}' },
  ]

  const doublyLines = [
    { key: 'd-include-io', text: '#include <iostream>' },
    { key: 'd-include-list', text: '#include <list>' },
    { key: 'd-blank-1', text: '' },
    { key: 'd-fwd-sig', text: 'void traverseForward(const std::list<int>& list) {' },
    { key: 'd-fwd-loop', text: '    for (auto it = list.begin(); it != list.end(); ++it)' },
    { key: 'd-fwd-print', text: "        std::cout << *it << ' ';" },
    { key: 'd-fwd-close', text: '}' },
    { key: 'd-blank-2', text: '' },
    { key: 'd-bwd-sig', text: 'void traverseBackward(const std::list<int>& list) {' },
    { key: 'd-bwd-loop', text: '    for (auto it = list.rbegin(); it != list.rend(); ++it)' },
    { key: 'd-bwd-print', text: "        std::cout << *it << ' ';" },
    { key: 'd-bwd-close', text: '}' },
  ]

  return {
    singly: { cpp: { label: 'C++', lines: traverseLines } },
    doubly: { cpp: { label: 'C++', lines: doublyLines } },
    traversal: { cpp: { label: 'C++', lines: traverseLines } },
    insertion: { cpp: { label: 'C++', lines: insertLines } },
    deletion: { cpp: { label: 'C++', lines: deleteLines } },
    searching: { cpp: { label: 'C++', lines: searchLines } },
    reverse: { cpp: { label: 'C++', lines: reverseLines } },
  }
}
