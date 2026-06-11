import { ArrayAlgorithm } from './ArrayAlgorithm.js';
import { buildClasses, sortedRange } from '../utils.js';

export class InsertionSort extends ArrayAlgorithm {
  id            = 'insertion';
  name          = 'Insertion Sort';
  category      = 'sort';
  categoryLabel = 'Sorting';
  time          = 'O(n²)';
  space         = 'O(1)';
  desc          = 'Picks each element (key) and inserts it into its correct position in the already-sorted prefix, shifting larger elements right to make room.';
  legend        = [
    { cls: 'key',    label: 'key'       },
    { cls: 'cmp',    label: 'comparing' },
    { cls: 'swap',   label: 'shifted'   },
    { cls: 'sorted', label: 'sorted'    },
  ];
  code = [
    'def insertion_sort(a):',
    '    for i in range(1, len(a)):',
    '        key = a[i]',
    '        j = i',
    '        while j > 0 and a[j-1] > key:',
    '            a[j] = a[j-1]',
    '            j -= 1',
    '        a[j] = key',
  ];

  generateSteps(input) {
    const values = [...input];
    const size = values.length;
    const steps = [];
    steps.push({ array: [...values], classes: buildClasses(size), status: 'Initial array', line: 1 });

    for (let current = 1; current < size; current++) {
      const key = values[current];
      let hole = current;

      steps.push({ array: [...values], classes: buildClasses(size, { [current]: 'key' }), status: `i = ${current}`, line: 2 });
      steps.push({ array: [...values], classes: buildClasses(size, { [current]: 'key' }), status: `key = a[${current}] = ${key}`, line: 3 });
      steps.push({ array: [...values], classes: buildClasses(size, { [current]: 'key' }), status: `j = i = ${hole}`, line: 4 });

      while (hole > 0 && values[hole - 1] > key) {
        const display = [...values]; display[hole] = key;
        steps.push({ array: display, classes: buildClasses(size, { [hole]: 'key', [hole - 1]: 'cmp' }),
          status: `COMPARE  a[${hole - 1}]=${values[hole - 1]}  >  key=${key}`, line: 5 });
        values[hole] = values[hole - 1];
        const shifted = [...values]; shifted[hole - 1] = key;
        steps.push({ array: shifted, classes: buildClasses(size, { [hole - 1]: 'key', [hole]: 'swap' }),
          status: `SHIFT  a[${hole}] ← ${values[hole]}`, line: 6 });
        hole--;
        const moved = [...values]; moved[hole] = key;
        steps.push({ array: moved, classes: buildClasses(size, { [hole]: 'key' }),
          status: `j -= 1  →  j = ${hole}`, line: 7 });
      }

      {
        const display = [...values]; display[hole] = key;
        const extra = hole > 0 ? { [hole - 1]: 'cmp' } : {};
        steps.push({ array: display, classes: buildClasses(size, { [hole]: 'key', ...extra }),
          status: hole === 0 ? `j=0 → exit loop` : `a[${hole - 1}]=${values[hole - 1]} ≤ key=${key} → exit`, line: 5 });
      }

      values[hole] = key;
      steps.push({ array: [...values], classes: buildClasses(size, sortedRange(0, current)),
        status: `PLACE  key=${key} → a[${hole}];  a[0..${current}] sorted`, line: 8 });
    }
    steps.push({ array: [...values], classes: Array(size).fill('done'), status: '✓ Sorted!', line: -1, done: true });
    return steps;
  }
}
