import { BubbleSort    } from './BubbleSort.js';
import { SelectionSort } from './SelectionSort.js';
import { InsertionSort } from './InsertionSort.js';
import { MergeSort     } from './MergeSort.js';
import { QuickSort     } from './QuickSort.js';
import { LinearSearch  } from './LinearSearch.js';
import { BinarySearch  } from './BinarySearch.js';
import { RedBlackTree  } from './RedBlackTree.js';
import { AVLTree       } from './AVLTree.js';
import { Queue         } from './Queue.js';
import { LinkedList    } from './LinkedList.js';

export const REGISTRY = [
  new BubbleSort(),
  new SelectionSort(),
  new InsertionSort(),
  new MergeSort(),
  new QuickSort(),
  new LinearSearch(),
  new BinarySearch(),
  new RedBlackTree(),
  new AVLTree(),
  new Queue(),
  new LinkedList(),
];

export const CATEGORIES = [];
const seenCategories = new Set();
REGISTRY.forEach(algorithm => {
  if (!seenCategories.has(algorithm.category)) {
    seenCategories.add(algorithm.category);
    CATEGORIES.push({ key: algorithm.category, label: algorithm.categoryLabel });
  }
});
