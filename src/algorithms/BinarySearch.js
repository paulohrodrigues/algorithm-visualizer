import { ArrayAlgorithm } from './ArrayAlgorithm.js';

export class BinarySearch extends ArrayAlgorithm {
  id            = 'binary';
  name          = 'Binary Search';
  category      = 'search';
  categoryLabel = 'Searching';
  time          = 'O(log n)';
  space         = 'O(1)';
  sampleInput   = [3, 7, 11, 15, 21, 28, 35, 42, 51, 60];
  canShuffle    = false;
  param         = { label: 'Target', value: 28, min: 1, max: 100 };
  desc          = 'Requires a sorted array. Checks the middle element and eliminates half the remaining range each step — far faster than linear search.';
  legend        = [
    { cls: 'key',   label: 'mid'        },
    { cls: 'found', label: 'found'      },
    { cls: 'out',   label: 'eliminated' },
  ];
  code = [
    'def binary_search(a, target):',
    '    lo, hi = 0, len(a) - 1',
    '    while lo <= hi:',
    '        mid = (lo + hi) // 2',
    '        if a[mid] == target:',
    '            return mid',
    '        elif a[mid] < target:',
    '            lo = mid + 1',
    '        else:',
    '            hi = mid - 1',
    '    return -1',
  ];

  generateSteps(values, target) {
    const size = values.length;
    const steps = [];
    steps.push({ array: [...values], classes: Array(size).fill(''), status: `Search for target = ${target}`, line: 1 });

    let low = 0, high = size - 1;
    steps.push({ array: [...values], classes: Array(size).fill(''), status: `lo=${low}, hi=${high}`, line: 2 });

    const rangeClasses = () =>
      Array.from({ length: size }, (_, index) => index < low || index > high ? 'out' : '');

    while (true) {
      if (low > high) {
        steps.push({ array: [...values], classes: Array(size).fill('out'), status: `lo (${low}) > hi (${high}) → stop`, line: 3 });
        break;
      }
      steps.push({ array: [...values], classes: rangeClasses(), status: `lo (${low}) ≤ hi (${high}) → continue`, line: 3 });

      const mid = (low + high) >> 1;
      const classes = rangeClasses();
      classes[mid] = 'key';
      steps.push({ array: [...values], classes, status: `mid = (${low}+${high})//2 = ${mid},  a[mid]=${values[mid]}`, line: 4 });

      if (values[mid] === target) {
        steps.push({ array: [...values], classes, status: `a[${mid}] = ${values[mid]} == target`, line: 5 });
        const foundClasses = [...classes]; foundClasses[mid] = 'found';
        steps.push({ array: [...values], classes: foundClasses, status: `✓ return ${mid}`, line: 6, done: true });
        return steps;
      } else if (values[mid] < target) {
        steps.push({ array: [...values], classes, status: `a[mid] ${values[mid]} < ${target}`, line: 7 });
        low = mid + 1;
        steps.push({ array: [...values], classes: rangeClasses(), status: `lo = mid + 1 = ${low}`, line: 8 });
      } else {
        steps.push({ array: [...values], classes, status: `a[mid] ${values[mid]} > ${target}`, line: 9 });
        high = mid - 1;
        steps.push({ array: [...values], classes: rangeClasses(), status: `hi = mid - 1 = ${high}`, line: 10 });
      }
    }

    steps.push({ array: [...values], classes: Array(size).fill('out'),
      status: `target ${target} not found → return -1`, line: 11, done: true });
    return steps;
  }
}
