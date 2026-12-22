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
  },
}
