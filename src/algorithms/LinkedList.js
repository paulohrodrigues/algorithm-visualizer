import { LinearAlgorithm } from './LinearAlgorithm.js';

export class LinkedList extends LinearAlgorithm {
  id            = 'linkedlist';
  name          = 'Linked List';
  category      = 'structure';
  categoryLabel = 'Structures';
  time          = 'O(n)';
  space         = 'O(n)';
  desc          = 'A chain of nodes where each node points to the next. Appending walks to the tail and links a new node; searching follows the pointers from the head until the value is found or the list ends.';
  legend        = [
    { cls: 'key',    label: 'inserted'   },
    { cls: 'cmp',    label: 'traversing' },
    { cls: 'sorted', label: 'found'      },
  ];
  code = [
    'def append(head, x):',
    '    node = Node(x)',
    '    if not head: return node',
    '    cur = head',
    '    while cur.next: cur = cur.next',
    '    cur.next = node',
    '',
    'def search(head, x):',
    '    cur = head',
    '    while cur and cur.value != x:',
    '        cur = cur.next',
    '    return cur',
  ];

  generateSteps(values) {
    const steps = [];
    const list = [];

    const snapshot = (status, line, done = false) => {
      steps.push({
        cells: list.map(entry => ({ ...entry })),
        pointers: list.length ? [{ label: 'HEAD', index: 0 }] : [],
        arrows: true,
        tail: 'null',
        status, line, done,
      });
    };

    snapshot('Empty list', 1);

    for (const value of values) {
      const wasEmpty = list.length === 0;
      list.forEach(entry => entry.state = '');
      list.push({ value, state: 'new' });
      snapshot(`node = Node(${value})`, 2);
      if (wasEmpty) {
        snapshot(`list was empty → ${value} becomes the head`, 3);
      } else {
        list[0].state = 'cmp';
        snapshot(`cur = head`, 4);
        list.forEach(entry => entry.state = '');
        list[list.length - 2].state = 'cmp';
        snapshot(`walk to the tail`, 5);
        list.forEach(entry => entry.state = '');
        list[list.length - 1].state = 'new';
        snapshot(`tail.next = node (${value})`, 6);
      }
    }

    const target = values[Math.floor(values.length / 2)];
    list.forEach(entry => entry.state = '');
    snapshot(`search(${target}):  cur = head`, 9);
    for (let index = 0; index < list.length; index++) {
      list.forEach(entry => entry.state = '');
      list[index].state = 'cmp';
      snapshot(`cur (${list[index].value}) != ${target}?`, 10);
      if (list[index].value === target) {
        list[index].state = 'sorted';
        snapshot(`match → return node at position ${index}`, 12, true);
        return steps;
      }
      snapshot(`cur = cur.next`, 11);
    }

    snapshot('✓ Done', -1, true);
    return steps;
  }
}
