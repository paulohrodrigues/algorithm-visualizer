import { ArrayAlgorithm } from './ArrayAlgorithm.js';
import { buildClasses, sortedRange } from '../utils.js';

export class BubbleSort extends ArrayAlgorithm {
  id            = 'bubble';
  name          = 'Bubble Sort';
  category      = 'sort';
  categoryLabel = 'Sorting';
  time          = 'O(n²)';
  space         = 'O(1)';
  desc          = 'Compares adjacent elements and swaps them if out of order. Repeats until no swaps occur — the largest values "bubble" to the end each pass.';
  legend        = [
    { cls: 'cmp',    label: 'comparing' },
    { cls: 'swap',   label: 'swapping'  },
    { cls: 'sorted', label: 'sorted'    },
  ];
  code = [
    'def bubble_sort(a):',
    '    for i in range(len(a) - 1):',
    '        for j in range(len(a) - 1 - i):',
    '            if a[j] > a[j + 1]:',
    '                a[j], a[j+1] = a[j+1], a[j]',
  ];

  generateSteps(input) {
    const values = [...input];
    const size = values.length;
    const steps = [];
    steps.push({ array: [...values], classes: buildClasses(size), status: 'Initial array', line: 1 });

    for (let pass = 0; pass < size - 1; pass++) {
      const sortedTail = sortedRange(size - pass, size - 1);
      steps.push({ array: [...values], classes: buildClasses(size, sortedTail), status: `Pass ${pass + 1}: bubble largest to end`, line: 2 });

      for (let index = 0; index < size - 1 - pass; index++) {
        steps.push({
          array: [...values], classes: buildClasses(size, sortedTail),
          status: `j = ${index}`, line: 3,
        });
        steps.push({
          array: [...values], classes: buildClasses(size, { ...sortedTail, [index]: 'cmp', [index + 1]: 'cmp' }),
          status: `Compare  a[${index}]=${values[index]}  vs  a[${index + 1}]=${values[index + 1]}`, line: 4,
        });
        if (values[index] > values[index + 1]) {
          [values[index], values[index + 1]] = [values[index + 1], values[index]];
          steps.push({
            array: [...values], classes: buildClasses(size, { ...sortedTail, [index]: 'swap', [index + 1]: 'swap' }),
            status: `Swap → a[${index}]=${values[index]}, a[${index + 1}]=${values[index + 1]}`, line: 5,
          });
        }
      }
      steps.push({
        array: [...values], classes: buildClasses(size, sortedRange(size - pass - 1, size - 1)),
        status: `a[${size - 1 - pass}]=${values[size - 1 - pass]} in final position`, line: 2,
      });
    }
    steps.push({ array: [...values], classes: Array(size).fill('done'), status: '✓ Sorted!', line: -1, done: true });
    return steps;
  }
}
