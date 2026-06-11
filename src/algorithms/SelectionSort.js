import { ArrayAlgorithm } from './ArrayAlgorithm.js';
import { buildClasses, sortedRange } from '../utils.js';

export class SelectionSort extends ArrayAlgorithm {
  id            = 'selection';
  name          = 'Selection Sort';
  category      = 'sort';
  categoryLabel = 'Sorting';
  time          = 'O(n²)';
  space         = 'O(1)';
  desc          = 'Scans the unsorted portion to find the minimum element, then places it at the start. Grows the sorted prefix one element at a time.';
  legend        = [
    { cls: 'min',    label: 'minimum'   },
    { cls: 'cmp',    label: 'comparing' },
    { cls: 'swap',   label: 'swapping'  },
    { cls: 'sorted', label: 'sorted'    },
  ];
  code = [
    'def selection_sort(a):',
    '    for i in range(len(a)):',
    '        min_idx = i',
    '        for j in range(i + 1, len(a)):',
    '            if a[j] < a[min_idx]:',
    '                min_idx = j',
    '        a[i], a[min_idx] = a[min_idx], a[i]',
  ];

  generateSteps(input) {
    const values = [...input];
    const size = values.length;
    const steps = [];
    steps.push({ array: [...values], classes: buildClasses(size), status: 'Initial array', line: 1 });

    for (let boundary = 0; boundary < size - 1; boundary++) {
      let minIndex = boundary;
      const sortedPrefix = boundary > 0 ? sortedRange(0, boundary - 1) : {};
      steps.push({ array: [...values], classes: buildClasses(size, { ...sortedPrefix, [boundary]: 'min' }),
        status: `i=${boundary}: find minimum in a[${boundary}..${size - 1}]`, line: 2 });
      steps.push({ array: [...values], classes: buildClasses(size, { ...sortedPrefix, [boundary]: 'min' }),
        status: `min_idx = ${minIndex}`, line: 3 });

      for (let scan = boundary + 1; scan < size; scan++) {
        steps.push({ array: [...values], classes: buildClasses(size, { ...sortedPrefix, [minIndex]: 'min' }),
          status: `j = ${scan}`, line: 4 });
        steps.push({ array: [...values], classes: buildClasses(size, { ...sortedPrefix, [minIndex]: 'min', [scan]: 'cmp' }),
          status: `Compare  a[${scan}]=${values[scan]}  vs  min a[${minIndex}]=${values[minIndex]}`, line: 5 });
        if (values[scan] < values[minIndex]) {
          minIndex = scan;
          steps.push({ array: [...values], classes: buildClasses(size, { ...sortedPrefix, [minIndex]: 'min' }),
            status: `New min: a[${minIndex}]=${values[minIndex]}`, line: 6 });
        }
      }

      if (minIndex !== boundary) {
        steps.push({ array: [...values], classes: buildClasses(size, { ...sortedPrefix, [boundary]: 'swap', [minIndex]: 'swap' }),
          status: `Swap  a[${boundary}]=${values[boundary]}  ↔  a[${minIndex}]=${values[minIndex]}`, line: 7 });
        [values[boundary], values[minIndex]] = [values[minIndex], values[boundary]];
      } else {
        steps.push({ array: [...values], classes: buildClasses(size, { ...sortedPrefix, [boundary]: 'min' }),
          status: `a[${boundary}]=${values[boundary]} already minimum, no swap needed`, line: 7 });
      }
      steps.push({ array: [...values], classes: buildClasses(size, sortedRange(0, boundary)),
        status: `a[${boundary}]=${values[boundary]} in final position`, line: 2 });
    }
    steps.push({ array: [...values], classes: Array(size).fill('done'), status: '✓ Sorted!', line: -1, done: true });
    return steps;
  }
}
