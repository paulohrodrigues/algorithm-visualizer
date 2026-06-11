import { LinearAlgorithm } from './LinearAlgorithm.js';

export class Queue extends LinearAlgorithm {
  id            = 'queue';
  name          = 'Queue (FIFO)';
  category      = 'structure';
  categoryLabel = 'Structures';
  time          = 'O(1)';
  space         = 'O(n)';
  desc          = 'First-In First-Out. Items are added at the rear (enqueue) and removed from the front (dequeue), so the element waiting longest is served first.';
  legend        = [
    { cls: 'key',  label: 'enqueued' },
    { cls: 'swap', label: 'dequeued' },
  ];
  code = [
    'def enqueue(q, x):',
    '    q.append(x)        # add at rear',
    '',
    'def dequeue(q):',
    '    return q.pop(0)    # remove from front',
  ];

  generateSteps(values) {
    const steps = [];
    const queue = [];

    const pointers = () => queue.length === 0 ? [] :
      (queue.length === 1 ? [{ label: 'F/R', index: 0 }]
                          : [{ label: 'FRONT', index: 0 }, { label: 'REAR', index: queue.length - 1 }]);

    const snapshot = (status, line, done = false) => {
      steps.push({ cells: queue.map(entry => ({ ...entry })), pointers: pointers(), arrows: false, status, line, done });
    };

    snapshot('Empty queue', 1);

    for (const value of values) {
      queue.forEach(entry => entry.state = '');
      queue.push({ value, state: 'new' });
      snapshot(`enqueue(${value}) → added at rear`, 2);
    }

    const removeCount = Math.min(3, queue.length);
    if (removeCount > 0) snapshot('now remove from the front', 4);
    for (let removed = 0; removed < removeCount; removed++) {
      queue.forEach(entry => entry.state = '');
      queue[0].state = 'remove';
      const value = queue[0].value;
      snapshot(`dequeue() → front is ${value}`, 5);
      queue.shift();
      snapshot(`removed ${value} from front`, 5);
    }

    queue.forEach(entry => entry.state = '');
    snapshot('✓ Done', -1, true);
    return steps;
  }
}
