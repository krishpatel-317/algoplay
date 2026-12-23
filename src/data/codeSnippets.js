/**
 * Code snippets keyed by topic > operation > language.
 * Each line has a stable semantic key so algorithm step `line` values
 * match across languages without relying on raw line numbers.
 */
export const CODE_SNIPPETS = {
  array: {
    access: {
      cpp: {
        label: 'C++',
        lines: [
          { key: 'include', text: '#include <stdexcept>' },
          { key: 'signature', text: 'int accessAt(const int arr[], int n, int index) {' },
          { key: 'bounds', text: '    if (index < 0 || index >= n) throw std::out_of_range("bad index");' },
          { key: 'return', text: '    return arr[index];' },
          { key: 'close', text: '}' },
        ],
      },
    },
    insert: {
      cpp: {
        label: 'C++',
        lines: [
          { key: 'signature', text: 'bool insertAt(int arr[], int& n, int capacity, int index, int value) {' },
          { key: 'bounds', text: '    if (n >= capacity || index < 0 || index > n) return false;' },
          { key: 'loop', text: '    for (int i = n; i > index; --i)' },
          { key: 'shift', text: '        arr[i] = arr[i - 1];' },
          { key: 'assign', text: '    arr[index] = value;' },
          { key: 'increment', text: '    ++n;' },
          { key: 'return', text: '    return true;' },
          { key: 'close', text: '}' },
        ],
      },
    },
    delete: {
      cpp: {
        label: 'C++',
        lines: [
          { key: 'signature', text: 'bool deleteAt(int arr[], int& n, int index) {' },
          { key: 'bounds', text: '    if (index < 0 || index >= n) return false;' },
          { key: 'loop', text: '    for (int i = index; i < n - 1; ++i)' },
          { key: 'shift', text: '        arr[i] = arr[i + 1];' },
          { key: 'decrement', text: '    --n;' },
          { key: 'return', text: '    return true;' },
          { key: 'close', text: '}' },
        ],
      },
    },
    traverse: {
      cpp: {
        label: 'C++',
        lines: [
          { key: 'include', text: '#include <iostream>' },
          { key: 'signature', text: 'void traverse(const int arr[], int n) {' },
          { key: 'loop', text: '    for (int i = 0; i < n; ++i)' },
          { key: 'print', text: "        std::cout << arr[i] << ' ';" },
          { key: 'close', text: '}' },
        ],
      },
    },
    'linear-search': {
      cpp: {
        label: 'C++',
        lines: [
          { key: 'signature', text: 'int linearSearch(const int arr[], int n, int target) {' },
          { key: 'loop', text: '    for (int i = 0; i < n; ++i)' },
          { key: 'compare', text: '        if (arr[i] == target) return i;' },
          { key: 'not-found', text: '    return -1;' },
          { key: 'close', text: '}' },
        ],
      },
    },
    'binary-search': {
      cpp: {
        label: 'C++',
        lines: [
          { key: 'signature', text: 'int binarySearch(const int arr[], int n, int target) {' },
          { key: 'init', text: '    int low = 0, high = n - 1;' },
          { key: 'loop', text: '    while (low <= high) {' },
          { key: 'mid', text: '        int mid = low + (high - low) / 2;' },
          { key: 'found', text: '        if (arr[mid] == target) return mid;' },
          { key: 'go-right', text: '        if (arr[mid] < target) low = mid + 1;' },
          { key: 'go-left', text: '        else high = mid - 1;' },
          { key: 'end-loop', text: '    }' },
          { key: 'not-found', text: '    return -1;' },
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

  const compose = (...blocks) => {
    const lines = [...header]
    blocks.forEach((block, idx) => {
      if (idx > 0) lines.push({ key: `blank-${idx}`, text: '' })
      lines.push(...block)
    })
    lines.push(...footer)
    return { label: 'C++', lines }
  }

  return {
    'push-pop': { cpp: compose(isEmpty, isFull, push, pop) },
    peek: { cpp: compose(isEmpty, peek) },
    'is-empty': { cpp: compose(isEmpty) },
    'is-full': { cpp: compose(isFull) },
    'using-array': { cpp: compose(isEmpty, isFull, push, pop, peek) },
  }
}

function buildQueueSnippets() {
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

  const compose = (header, ...blocks) => {
    const lines = [...header]
    blocks.forEach((block, idx) => {
      if (idx > 0) lines.push({ key: `blank-${idx}`, text: '' })
      lines.push(...block)
    })
    lines.push(...footer)
    return { label: 'C++', lines }
  }

  return {
    'enqueue-dequeue': {
      cpp: compose(linearHeader, linearIsEmpty, linearIsFull, linearEnqueue, linearDequeue),
    },
    'peek-front': { cpp: compose(linearHeader, linearIsEmpty, linearPeek) },
    'is-empty': { cpp: compose(linearHeader, linearIsEmpty) },
    'is-full': { cpp: compose(linearHeader, linearIsFull) },
    'single-ended': {
      cpp: compose(linearHeader, linearIsEmpty, linearIsFull, linearEnqueue, linearDequeue),
    },
    circular: {
      cpp: compose(
        circularHeader,
        circularIsEmpty,
        circularIsFull,
        circularEnqueue,
        circularDequeue,
      ),
    },
    'using-array': {
      cpp: compose(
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
  const nodeStruct = [
    { key: 'struct-open', text: 'struct Node {' },
    { key: 'struct-data', text: '    int data;' },
    { key: 'struct-next', text: '    Node* next;' },
    { key: 'struct-close', text: '};' },
  ]

  const traverseFn = [
    { key: 'trav-sig', text: 'void traverse(Node* head) {' },
    { key: 'trav-loop', text: '    for (Node* cur = head; cur != nullptr; cur = cur->next)' },
    { key: 'trav-print', text: "        std::cout << cur->data << ' ';" },
    { key: 'trav-close', text: '}' },
  ]

  const searchFn = [
    { key: 'search-sig', text: 'int search(Node* head, int target) {' },
    { key: 'search-index', text: '    int index = 0;' },
    { key: 'search-loop', text: '    for (Node* cur = head; cur != nullptr; cur = cur->next, ++index)' },
    { key: 'search-compare', text: '        if (cur->data == target) return index;' },
    { key: 'search-not-found', text: '    return -1;' },
    { key: 'search-close', text: '}' },
  ]

  const insertFn = [
    { key: 'ins-sig', text: 'bool insertAt(Node*& head, int index, int value) {' },
    { key: 'ins-neg', text: '    if (index < 0) return false;' },
    { key: 'ins-head-check', text: '    if (index == 0) {' },
    { key: 'ins-head-write', text: '        head = new Node{value, head};' },
    { key: 'ins-head-return', text: '        return true;' },
    { key: 'ins-head-close', text: '    }' },
    { key: 'ins-prev-init', text: '    Node* prev = head;' },
    { key: 'ins-walk-loop', text: '    for (int i = 0; prev != nullptr && i < index - 1; ++i)' },
    { key: 'ins-walk-step', text: '        prev = prev->next;' },
    { key: 'ins-null-check', text: '    if (prev == nullptr) return false;' },
    { key: 'ins-splice', text: '    prev->next = new Node{value, prev->next};' },
    { key: 'ins-return', text: '    return true;' },
    { key: 'ins-close', text: '}' },
  ]

  const deleteFn = [
    { key: 'del-sig', text: 'bool deleteAt(Node*& head, int index) {' },
    { key: 'del-guard', text: '    if (head == nullptr || index < 0) return false;' },
    { key: 'del-target-init', text: '    Node* target = head;' },
    { key: 'del-head-if', text: '    if (index == 0) {' },
    { key: 'del-head-advance', text: '        head = head->next;' },
    { key: 'del-else', text: '    } else {' },
    { key: 'del-prev-init', text: '        Node* prev = head;' },
    { key: 'del-walk-loop', text: '        for (int i = 0; prev->next != nullptr && i < index - 1; ++i)' },
    { key: 'del-walk-step', text: '            prev = prev->next;' },
    { key: 'del-set-target', text: '        target = prev->next;' },
    { key: 'del-target-check', text: '        if (target == nullptr) return false;' },
    { key: 'del-relink', text: '        prev->next = target->next;' },
    { key: 'del-end-if', text: '    }' },
    { key: 'del-free', text: '    delete target;' },
    { key: 'del-return', text: '    return true;' },
    { key: 'del-close', text: '}' },
  ]

  const reverseFn = [
    { key: 'rev-sig', text: 'Node* reverse(Node* head) {' },
    { key: 'rev-init', text: '    Node* prev = nullptr;' },
    { key: 'rev-init-cur', text: '    Node* cur = head;' },
    { key: 'rev-loop', text: '    while (cur != nullptr) {' },
    { key: 'rev-save-next', text: '        Node* next = cur->next;' },
    { key: 'rev-flip', text: '        cur->next = prev;' },
    { key: 'rev-advance', text: '        prev = cur;' },
    { key: 'rev-advance-cur', text: '        cur = next;' },
    { key: 'rev-end-loop', text: '    }' },
    { key: 'rev-return', text: '    return prev;' },
    { key: 'rev-close', text: '}' },
  ]

  const doublyLines = [
    { key: 'd-include', text: '#include <iostream>' },
    { key: 'd-struct-open', text: 'struct DNode {' },
    { key: 'd-struct-data', text: '    int data;' },
    { key: 'd-struct-prev', text: '    DNode* prev;' },
    { key: 'd-struct-next', text: '    DNode* next;' },
    { key: 'd-struct-close', text: '};' },
    { key: 'd-blank-1', text: '' },
    { key: 'd-append-sig', text: 'void append(DNode*& head, DNode*& tail, int value) {' },
    { key: 'd-append-new', text: '    DNode* node = new DNode{value, tail, nullptr};' },
    { key: 'd-append-link', text: '    if (tail != nullptr) tail->next = node;' },
    { key: 'd-append-else', text: '    else head = node;' },
    { key: 'd-append-tail', text: '    tail = node;' },
    { key: 'd-append-close', text: '}' },
    { key: 'd-blank-2', text: '' },
    { key: 'd-fwd-sig', text: 'void traverseForward(DNode* head) {' },
    { key: 'd-fwd-loop', text: '    for (DNode* cur = head; cur != nullptr; cur = cur->next)' },
    { key: 'd-fwd-print', text: "        std::cout << cur->data << ' ';" },
    { key: 'd-fwd-close', text: '}' },
    { key: 'd-blank-3', text: '' },
    { key: 'd-bwd-sig', text: 'void traverseBackward(DNode* tail) {' },
    { key: 'd-bwd-loop', text: '    for (DNode* cur = tail; cur != nullptr; cur = cur->prev)' },
    { key: 'd-bwd-print', text: "        std::cout << cur->data << ' ';" },
    { key: 'd-bwd-close', text: '}' },
  ]

  const compose = (includeIostream, ...blocks) => {
    const lines = includeIostream
      ? [{ key: 'include-io', text: '#include <iostream>' }]
      : []
    blocks.forEach((block, idx) => {
      if (lines.length > 0 && idx >= 0) {
        lines.push({ key: `blank-${idx}`, text: '' })
      }
      lines.push(...block)
    })
    return { label: 'C++', lines }
  }

  return {
    singly: { cpp: compose(true, nodeStruct, traverseFn) },
    doubly: { cpp: { label: 'C++', lines: doublyLines } },
    traversal: { cpp: compose(true, nodeStruct, traverseFn) },
    insertion: { cpp: compose(false, nodeStruct, insertFn) },
    deletion: { cpp: compose(false, nodeStruct, deleteFn) },
    searching: { cpp: compose(false, nodeStruct, searchFn) },
    reverse: { cpp: compose(false, nodeStruct, reverseFn) },
  }
}
