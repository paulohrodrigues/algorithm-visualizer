import { ArrayAlgorithm } from './ArrayAlgorithm.js';

export class MergeSort extends ArrayAlgorithm {
  id            = 'merge';
  name          = 'Merge Sort';
  category      = 'sort';
  categoryLabel = 'Sorting';
  time          = 'O(n log n)';
  space         = 'O(n)';
  desc          = 'Recursively splits the array in half, sorts each half, then merges the two sorted halves together. Dimmed elements are outside the current subarray.';
  legend        = [
    { cls: 'cmp',    label: 'left half'  },
    { cls: 'pivot',  label: 'right half' },
    { cls: 'key',    label: 'placing'    },
    { cls: 'sorted', label: 'merged'     },
    { cls: 'dim',    label: 'inactive'   },
  ];
  code = [
    'def merge_sort(a, lo, hi):',
    '    if lo >= hi: return',
    '    mid = (lo + hi) // 2',
    '    merge_sort(a, lo, mid)',
    '    merge_sort(a, mid + 1, hi)',
    '    merge(a, lo, mid, hi)',
    '',
    'def merge(a, lo, mid, hi):',
    '    left = a[lo : mid + 1]',
    '    right = a[mid + 1 : hi + 1]',
    '    i = j = 0;  k = lo',
    '    while i < len(left) and j < len(right):',
    '        if left[i] <= right[j]:',
    '            a[k] = left[i];  i += 1',
    '        else:',
    '            a[k] = right[j]; j += 1',
    '        k += 1',
    '    while i < len(left):',
    '        a[k] = left[i];  i += 1;  k += 1',
    '    while j < len(right):',
    '        a[k] = right[j]; j += 1;  k += 1',
  ];

  generateSteps(input) {
    const values = [...input];
    const size = values.length;
    const steps = [];

    const dimmedClasses = (low, high) =>
      Array.from({ length: size }, (_, index) => (index < low || index > high) ? 'dim' : '');

    const buildDisplay = (writePos, left, leftIndex, right, rightIndex) => {
      const display = [...values];
      let position = writePos;
      for (let index = leftIndex;  index < left.length;  index++) display[position++] = left[index];
      for (let index = rightIndex; index < right.length; index++) display[position++] = right[index];
      return display;
    };

    const merge = (low, mid, high) => {
      const left  = values.slice(low, mid + 1);
      const right = values.slice(mid + 1, high + 1);

      const startClasses = dimmedClasses(low, high);
      for (let index = low;     index <= mid;  index++) startClasses[index] = 'cmp';
      for (let index = mid + 1; index <= high; index++) startClasses[index] = 'pivot';
      steps.push({ array: [...values], classes: startClasses, status: `left = [${left.join(', ')}]`, line: 9 });
      steps.push({ array: [...values], classes: startClasses, status: `right = [${right.join(', ')}]`, line: 10 });
      steps.push({ array: [...values], classes: startClasses, status: `i = j = 0;  k = ${low}`, line: 11 });

      let leftIndex = 0, rightIndex = 0, writePos = low;

      while (true) {
        const leftRemaining = left.length - leftIndex;
        const display = buildDisplay(writePos, left, leftIndex, right, rightIndex);
        const condClasses = dimmedClasses(low, high);
        for (let index = low; index < writePos; index++) condClasses[index] = 'sorted';
        if (leftIndex < left.length) condClasses[writePos] = 'cmp';
        if (rightIndex < right.length) condClasses[writePos + leftRemaining] = 'pivot';

        if (!(leftIndex < left.length && rightIndex < right.length)) {
          steps.push({ array: display, classes: condClasses, status: 'while: one side exhausted → exit', line: 12 });
          break;
        }
        steps.push({ array: display, classes: condClasses,
          status: `while: i=${leftIndex} < ${left.length}  and  j=${rightIndex} < ${right.length}`, line: 12 });
        steps.push({ array: display, classes: condClasses,
          status: `Compare  left ${left[leftIndex]}  ≤  right ${right[rightIndex]}?`, line: 13 });

        const fromLeft = left[leftIndex] <= right[rightIndex];
        const value = fromLeft ? left[leftIndex++] : right[rightIndex++];
        values[writePos] = value;
        const displayAfter = buildDisplay(writePos + 1, left, leftIndex, right, rightIndex);
        const classesAfter = dimmedClasses(low, high);
        for (let index = low; index <= writePos; index++) classesAfter[index] = index < writePos ? 'sorted' : 'key';
        steps.push({ array: displayAfter, classes: classesAfter,
          status: fromLeft ? `take left ${value} → a[${writePos}]` : `take right ${value} → a[${writePos}]`,
          line: fromLeft ? 14 : 16 });
        writePos++;
      }

      {
        const cls = dimmedClasses(low, high);
        for (let index = low; index < writePos; index++) cls[index] = 'sorted';
        steps.push({ array: [...values], classes: cls,
          status: leftIndex < left.length ? `while left: ${left.length - leftIndex} remaining` : 'while left: empty → skip',
          line: 18 });
      }
      while (leftIndex < left.length) {
        values[writePos] = left[leftIndex++];
        const classes = dimmedClasses(low, high);
        for (let index = low; index <= writePos; index++) classes[index] = 'sorted';
        steps.push({ array: [...values], classes, status: `Copy left: a[${writePos}]=${values[writePos]}`, line: 19 });
        writePos++;
      }

      {
        const cls = dimmedClasses(low, high);
        for (let index = low; index < writePos; index++) cls[index] = 'sorted';
        steps.push({ array: [...values], classes: cls,
          status: rightIndex < right.length ? `while right: ${right.length - rightIndex} remaining` : 'while right: empty → skip',
          line: 20 });
      }
      while (rightIndex < right.length) {
        values[writePos] = right[rightIndex++];
        const classes = dimmedClasses(low, high);
        for (let index = low; index <= writePos; index++) classes[index] = 'sorted';
        steps.push({ array: [...values], classes, status: `Copy right: a[${writePos}]=${values[writePos]}`, line: 21 });
        writePos++;
      }

      const mergedClasses = dimmedClasses(low, high);
      for (let index = low; index <= high; index++) mergedClasses[index] = 'sorted';
      steps.push({ array: [...values], classes: mergedClasses, status: `[${low}..${high}] merged`, line: 6 });
    };

    const sort = (low, high) => {
      if (low >= high) {
        if (low === high) {
          const classes = dimmedClasses(low, high); classes[low] = 'sorted';
          steps.push({ array: [...values], classes, status: `Base case: [${low}] is a single sorted element`, line: 2 });
        }
        return;
      }
      const mid = (low + high) >> 1;
      steps.push({ array: [...values], classes: dimmedClasses(low, high), status: `Split [${low}..${high}]  →  [${low}..${mid}] & [${mid + 1}..${high}]`, line: 3 });
      steps.push({ array: [...values], classes: dimmedClasses(low, high), status: `merge_sort(a, ${low}, ${mid})`, line: 4 });
      sort(low, mid);
      steps.push({ array: [...values], classes: dimmedClasses(low, high), status: `merge_sort(a, ${mid + 1}, ${high})`, line: 5 });
      sort(mid + 1, high);
      steps.push({ array: [...values], classes: dimmedClasses(low, high), status: `merge(a, ${low}, ${mid}, ${high})`, line: 6 });
      merge(low, mid, high);
    };

    steps.push({ array: [...values], classes: Array(size).fill(''), status: 'Initial array', line: 1 });
    sort(0, size - 1);
    steps.push({ array: [...values], classes: Array(size).fill('done'), status: '✓ Sorted!', line: -1, done: true });
    return steps;
  }
}
