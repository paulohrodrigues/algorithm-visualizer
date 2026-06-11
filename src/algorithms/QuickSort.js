import { ArrayAlgorithm } from './ArrayAlgorithm.js';

export class QuickSort extends ArrayAlgorithm {
  id            = 'quick';
  name          = 'Quick Sort';
  category      = 'sort';
  categoryLabel = 'Sorting';
  time          = 'O(n log n)';
  space         = 'O(log n)';
  desc          = 'Picks a pivot (last element), partitions elements ≤ pivot to the left and > pivot to the right, then recurses on each partition.';
  legend        = [
    { cls: 'pivot',  label: 'pivot'      },
    { cls: 'cmp',    label: 'comparing'  },
    { cls: 'min',    label: 'boundary i' },
    { cls: 'swap',   label: 'swapping'   },
    { cls: 'sorted', label: 'placed'     },
    { cls: 'dim',    label: 'inactive'   },
  ];
  code = [
    'def quick_sort(a, lo, hi):',
    '    if lo >= hi: return',
    '    pi = partition(a, lo, hi)',
    '    quick_sort(a, lo, pi - 1)',
    '    quick_sort(a, pi + 1, hi)',
    '',
    'def partition(a, lo, hi):',
    '    pivot = a[hi]',
    '    i = lo - 1',
    '    for j in range(lo, hi):',
    '        if a[j] <= pivot:',
    '            i += 1',
    '            a[i], a[j] = a[j], a[i]',
    '    a[i+1], a[hi] = a[hi], a[i+1]',
    '    return i + 1',
  ];

  generateSteps(input) {
    const values = [...input];
    const size = values.length;
    const steps = [];
    const placed = new Set();

    const subarrayClasses = (low, high) =>
      Array.from({ length: size }, (_, index) => {
        if (placed.has(index)) return 'sorted';
        return (index < low || index > high) ? 'dim' : '';
      });

    const partition = (low, high) => {
      const pivotValue = values[high];
      let boundary = low - 1;

      const startClasses = subarrayClasses(low, high); startClasses[high] = 'pivot';
      steps.push({ array: [...values], classes: startClasses, status: `Pivot = a[${high}] = ${pivotValue}`, line: 8 });

      const initClasses = subarrayClasses(low, high); initClasses[high] = 'pivot';
      steps.push({ array: [...values], classes: initClasses, status: `i = lo - 1 = ${boundary}`, line: 9 });

      for (let scan = low; scan < high; scan++) {
        const jClasses = subarrayClasses(low, high); jClasses[high] = 'pivot';
        if (boundary >= low) jClasses[boundary] = 'min';
        steps.push({ array: [...values], classes: jClasses, status: `j = ${scan}`, line: 10 });

        const classes = subarrayClasses(low, high); classes[high] = 'pivot';
        if (boundary >= low) classes[boundary] = 'min';
        classes[scan] = 'cmp';
        steps.push({ array: [...values], classes, status: `Compare  a[${scan}]=${values[scan]}  ≤  pivot=${pivotValue}?`, line: 11 });

        if (values[scan] <= pivotValue) {
          boundary++;
          const incrClasses = subarrayClasses(low, high); incrClasses[high] = 'pivot'; incrClasses[boundary] = 'min';
          steps.push({ array: [...values], classes: incrClasses, status: `YES → i++ → i=${boundary}`, line: 12 });
          if (boundary !== scan) {
            [values[boundary], values[scan]] = [values[scan], values[boundary]];
            const swapClasses = subarrayClasses(low, high); swapClasses[high] = 'pivot'; swapClasses[boundary] = 'swap'; swapClasses[scan] = 'swap';
            steps.push({ array: [...values], classes: swapClasses, status: `swap  a[${boundary}]↔a[${scan}]`, line: 13 });
          }
        } else {
          const skipClasses = subarrayClasses(low, high); skipClasses[high] = 'pivot';
          if (boundary >= low) skipClasses[boundary] = 'min';
          steps.push({ array: [...values], classes: skipClasses, status: `NO  → skip`, line: 11 });
        }
      }

      [values[boundary + 1], values[high]] = [values[high], values[boundary + 1]];
      const pivotIndex = boundary + 1;
      placed.add(pivotIndex);
      const finalClasses = subarrayClasses(low, high); finalClasses[pivotIndex] = 'key';
      steps.push({ array: [...values], classes: finalClasses, status: `Place pivot ${pivotValue} at position ${pivotIndex}`, line: 14 });
      steps.push({ array: [...values], classes: finalClasses, status: `return ${pivotIndex}`, line: 15 });
      return pivotIndex;
    };

    const sort = (low, high) => {
      if (low > high) return;
      if (low === high) {
        placed.add(low);
        const classes = subarrayClasses(low, high);
        steps.push({ array: [...values], classes, status: `Base case: [${low}] is already placed`, line: 2 });
        return;
      }
      steps.push({ array: [...values], classes: subarrayClasses(low, high), status: `quickSort([${low}..${high}])`, line: 1 });
      steps.push({ array: [...values], classes: subarrayClasses(low, high), status: `pi = partition(a, ${low}, ${high})`, line: 3 });
      const pivotIndex = partition(low, high);
      steps.push({ array: [...values], classes: subarrayClasses(low, high), status: `quick_sort(a, ${low}, ${pivotIndex - 1})`, line: 4 });
      sort(low, pivotIndex - 1);
      steps.push({ array: [...values], classes: subarrayClasses(low, high), status: `quick_sort(a, ${pivotIndex + 1}, ${high})`, line: 5 });
      sort(pivotIndex + 1, high);
    };

    steps.push({ array: [...values], classes: Array(size).fill(''), status: 'Initial array', line: 1 });
    sort(0, size - 1);
    steps.push({ array: [...values], classes: Array(size).fill('done'), status: '✓ Sorted!', line: -1, done: true });
    return steps;
  }
}
