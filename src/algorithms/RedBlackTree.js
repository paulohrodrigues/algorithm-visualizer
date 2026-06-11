import { TreeAlgorithm } from './TreeAlgorithm.js';

const RED = 'red', BLACK = 'black';

export class RedBlackTree extends TreeAlgorithm {
  sampleInput = [1, 3, 2, 5, 4, 7, 6];
  id            = 'redblack';
  name          = 'Red-Black Tree';
  category      = 'tree';
  categoryLabel = 'Trees';
  time          = 'O(log n)';
  space         = 'O(n)';
  desc          = 'Self-balancing binary search tree. Every node is red or black, and coloring rules plus rotations keep the height O(log n). Here the values are inserted one by one.';
  legend        = [
    { cls: 'swap',     label: 'red node'           },
    { cls: 'rb-black', label: 'black node'         },
    { cls: 'cmp',      label: 'comparing'          },
    { cls: 'key',      label: 'inserted'           },
    { cls: 'pivot',    label: 'rotation / recolor' },
  ];
  code = [
    'def insert(root, z):',
    '    bst_insert(root, z)   # z is RED',
    '    fix_insert(z)',
    '',
    'def fix_insert(z):',
    '    while z.parent.color == RED:',
    '        if uncle.color == RED:',
    '            recolor(parent, uncle, grandparent)',
    '            z = grandparent',
    '        else:',
    '            if z is an inner child:',
    '                rotate(z.parent)',
    '            recolor(parent, grandparent)',
    '            rotate(grandparent)',
    '    root.color = BLACK',
  ];

  generateSteps(values) {
    const steps = [];
    let root = null;
    let nextId = 0;

    const createNode = value => ({ value, color: RED, left: null, right: null, parent: null, id: ++nextId });

    const snapshot = (status, line, stateById = {}, done = false) => {
      const nodes = [], edges = [];
      let column = 0;
      (function walk(node, depth, parentId) {
        if (!node) return;
        walk(node.left, depth + 1, node.id);
        nodes.push({ id: node.id, value: node.value, color: node.color, column: column++, depth, state: stateById[node.id] || '' });
        if (parentId != null) edges.push({ from: parentId, to: node.id });
        walk(node.right, depth + 1, node.id);
      })(root, 0, null);
      steps.push({ nodes, edges, status, line, done });
    };

    const rotateLeft = node => {
      const child = node.right;
      node.right = child.left;
      if (child.left) child.left.parent = node;
      child.parent = node.parent;
      if (!node.parent) root = child;
      else if (node === node.parent.left) node.parent.left = child;
      else node.parent.right = child;
      child.left = node;
      node.parent = child;
    };

    const rotateRight = node => {
      const child = node.left;
      node.left = child.right;
      if (child.right) child.right.parent = node;
      child.parent = node.parent;
      if (!node.parent) root = child;
      else if (node === node.parent.right) node.parent.right = child;
      else node.parent.left = child;
      child.right = node;
      node.parent = child;
    };

    const fixInsert = node => {
      while (true) {
        if (!node.parent) {
          snapshot(`z is the root → stop fixing`, 6, { [node.id]: 'cmp' });
          break;
        }
        if (node.parent.color !== RED) {
          snapshot(`z.parent (${node.parent.value}) is BLACK → stop fixing`, 6, { [node.id]: 'cmp', [node.parent.id]: 'cmp' });
          break;
        }
        snapshot(`z.parent (${node.parent.value}) is RED → keep fixing`, 6, { [node.id]: 'cmp', [node.parent.id]: 'cmp' });

        let parent = node.parent;
        let grandparent = parent.parent;

        if (parent === grandparent.left) {
          const uncle = grandparent.right;
          if (uncle && uncle.color === RED) {
            snapshot(`Check uncle: ${uncle.value} is RED`, 7, { [uncle.id]: 'cmp', [parent.id]: 'cmp' });
            parent.color = BLACK; uncle.color = BLACK; grandparent.color = RED;
            snapshot(`Case 1: recolor parent, uncle and grandparent`, 8,
              { [parent.id]: 'fix', [uncle.id]: 'fix', [grandparent.id]: 'fix' });
            node = grandparent;
            snapshot(`z moves up to the grandparent`, 9, { [node.id]: 'cmp' });
          } else {
            snapshot(`Check uncle: ${uncle ? uncle.value + ' is BLACK' : 'missing (BLACK)'} → rotate`, 7, uncle ? { [uncle.id]: 'cmp' } : {});
            if (node === parent.right) {
              snapshot(`z is an inner child → left-rotate the parent`, 11, { [node.id]: 'cmp' });
              node = parent;
              rotateLeft(node);
              parent = node.parent;
              grandparent = parent.parent;
              snapshot(`rotated parent → now Case 3`, 12, { [node.id]: 'fix' });
            } else {
              snapshot(`z is an outer child → go straight to Case 3`, 11, { [node.id]: 'cmp' });
            }
            parent.color = BLACK; grandparent.color = RED;
            snapshot(`Case 3: recolor parent and grandparent`, 13, { [parent.id]: 'fix', [grandparent.id]: 'fix' });
            rotateRight(grandparent);
            snapshot(`Case 3: right-rotate the grandparent`, 14, { [parent.id]: 'fix' });
          }
        } else {
          const uncle = grandparent.left;
          if (uncle && uncle.color === RED) {
            snapshot(`Check uncle: ${uncle.value} is RED`, 7, { [uncle.id]: 'cmp', [parent.id]: 'cmp' });
            parent.color = BLACK; uncle.color = BLACK; grandparent.color = RED;
            snapshot(`Case 1: recolor parent, uncle and grandparent`, 8,
              { [parent.id]: 'fix', [uncle.id]: 'fix', [grandparent.id]: 'fix' });
            node = grandparent;
            snapshot(`z moves up to the grandparent`, 9, { [node.id]: 'cmp' });
          } else {
            snapshot(`Check uncle: ${uncle ? uncle.value + ' is BLACK' : 'missing (BLACK)'} → rotate`, 7, uncle ? { [uncle.id]: 'cmp' } : {});
            if (node === parent.left) {
              snapshot(`z is an inner child → right-rotate the parent`, 11, { [node.id]: 'cmp' });
              node = parent;
              rotateRight(node);
              parent = node.parent;
              grandparent = parent.parent;
              snapshot(`rotated parent → now Case 3`, 12, { [node.id]: 'fix' });
            } else {
              snapshot(`z is an outer child → go straight to Case 3`, 11, { [node.id]: 'cmp' });
            }
            parent.color = BLACK; grandparent.color = RED;
            snapshot(`Case 3: recolor parent and grandparent`, 13, { [parent.id]: 'fix', [grandparent.id]: 'fix' });
            rotateLeft(grandparent);
            snapshot(`Case 3: left-rotate the grandparent`, 14, { [parent.id]: 'fix' });
          }
        }
      }
      if (root.color !== BLACK) {
        root.color = BLACK;
        snapshot(`Root is always black`, 15, { [root.id]: 'fix' });
      }
    };

    const insert = value => {
      const newNode = createNode(value);
      if (!root) {
        root = newNode;
        snapshot(`Insert ${value} as the root`, 2, { [newNode.id]: 'new' });
        snapshot(`fix_insert(${value})`, 3, { [newNode.id]: 'new' });
        fixInsert(newNode);
        return;
      }
      let current = root, parent = null;
      while (current) {
        snapshot(`Compare ${value} with ${current.value}`, 2, { [current.id]: 'cmp' });
        parent = current;
        current = value < current.value ? current.left : current.right;
      }
      newNode.parent = parent;
      if (value < parent.value) parent.left = newNode; else parent.right = newNode;
      snapshot(`Insert ${value} as a red leaf`, 2, { [newNode.id]: 'new' });
      snapshot(`fix_insert(${value})`, 3, { [newNode.id]: 'new' });
      fixInsert(newNode);
    };

    snapshot('Empty tree', 1);
    for (const value of values) insert(value);
    snapshot('✓ All insertions complete!', -1, {}, true);
    return steps;
  }
}
