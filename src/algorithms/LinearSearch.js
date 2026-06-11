import { ArrayAlgorithm } from './ArrayAlgorithm.js';
import { buildClasses } from '../utils.js';

export class LinearSearch extends ArrayAlgorithm {
  id            = 'linear';
  name          = 'Linear Search';
  category      = 'search';
  categoryLabel = 'Searching';
  time          = 'O(n)';
  space         = 'O(1)';
  sampleInput   = [3, 7, 11, 15, 21, 28, 35, 42, 51, 60];
  canShuffle    = false;
  param         = { label: 'Target', value: 28, min: 1, max: 100 };
  desc          = 'Checks every element from left to right until the target is found or the array is exhausted. Works on any array — sorted or not.';
  legend        = [
    { cls: 'cmp',   label: 'checking'             },
    { cls: 'found', label: 'found'                 },
    { cls: 'out',   label: 'checked / not found'   },
  ];
  code = [
    'def linear_search(a, target):',
    '    for i in range(len(a)):',
    '        if a[i] == target:',
    '            return i',
    '    return -1',
  ];

  generateSteps(values, target) {
    const size = values.length;
    const steps = [];
    steps.push({ array: [...values], classes: Array(size).fill(''), status: `Search for target = ${target}`, line: 1 });

    for (let index = 0; index < size; index++) {
      const checkedClasses = {};
      for (let checked = 0; checked < index; checked++) checkedClasses[checked] = 'out';
      steps.push({ array: [...values], classes: buildClasses(size, checkedClasses),
        status: `i = ${index}`, line: 2 });
      steps.push({ array: [...values], classes: buildClasses(size, { ...checkedClasses, [index]: 'cmp' }),
        status: `Check  a[${index}] = ${values[index]}  vs  target = ${target}`, line: 3 });
      if (values[index] === target) {
        steps.push({ array: [...values], classes: buildClasses(size, { ...checkedClasses, [index]: 'found' }),
          status: `✓ Found!  a[${index}] = ${target}`, line: 4, done: true });
        return steps;
      }
    }
    steps.push({ array: [...values], classes: Array(size).fill('out'),
      status: `Target ${target} not found — return -1`, line: 5, done: true });
    return steps;
  }
}
