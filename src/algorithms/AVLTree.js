import { TreeAlgorithm } from './TreeAlgorithm.js';

export class AVLTree extends TreeAlgorithm {
  id            = 'avl';
  name          = 'AVL Tree';
  category      = 'tree';
  categoryLabel = 'Trees';
  time          = 'O(log n)';
  space         = 'O(n)';
  desc          = 'Height-balanced binary search tree. After each insertion it checks the balance factor of every ancestor and applies LL, RR, LR or RL rotations so that the two subtrees of any node differ in height by at most one.';
  legend        = [
    { cls: 'cmp',   label: 'comparing' },
    { cls: 'key',   label: 'inserted'  },
    { cls: 'pivot', label: 'rotation'  },
  ];
  code = [
    'def insert(node, v):',
    '    bst_insert(node, v)',
    '    update_height(node)',
    '    b = height(left) - height(right)',
    '    if b > 1 and v < node.left.value:',
    '        right_rotate(node)          # LL',
    '    elif b < -1 and v > node.right.value:',
    '        left_rotate(node)           # RR',
    '    elif b > 1:',
    '        left_rotate(node.left)      # LR',
    '        right_rotate(node)',
    '    elif b < -1:',
    '        right_rotate(node.right)    # RL',
    '        left_rotate(node)',
  ];

  generateSteps(values) {
    const steps = [];
    let root = null;
    let nextId = 0;

    const createNode = value => ({ value, left: null, right: null, parent: null, height: 1, id: ++nextId });
    const heightOf = node => (node ? node.height : 0);
    const updateHeight = node => { node.height = 1 + Math.max(heightOf(node.left), heightOf(node.right)); };

    const snapshot = (status, line, stateById = {}, done = false) => {
      const nodes = [], edges = [];
      let column = 0;
      (function walk(node, depth, parentId) {
        if (!node) return;
        walk(node.left, depth + 1, node.id);
        nodes.push({ id: node.id, value: node.value, color: 'black', column: column++, depth, state: stateById[node.id] || '' });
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
      updateHeight(node); updateHeight(child);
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
      updateHeight(node); updateHeight(child);
    };

    const insert = value => {
      const newNode = createNode(value);
      if (!root) {
        root = newNode;
        snapshot(`Insert ${value} as the root`, 2, { [newNode.id]: 'new' });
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
      snapshot(`Insert ${value} as a leaf`, 2, { [newNode.id]: 'new' });

      let ancestor = parent;
      while (ancestor) {
        updateHeight(ancestor);
        snapshot(`Update height of ${ancestor.value}`, 3, { [ancestor.id]: 'cmp' });
        const balance = heightOf(ancestor.left) - heightOf(ancestor.right);
        snapshot(`Balance at ${ancestor.value} = ${balance}`, 4, { [ancestor.id]: 'cmp' });

        if (balance > 1 && value < ancestor.left.value) {
          snapshot(`b > 1 and ${value} < ${ancestor.left.value} → LL case`, 5, { [ancestor.id]: 'fix' });
          snapshot(`right-rotate ${ancestor.value}`, 6, { [ancestor.id]: 'fix' });
          rotateRight(ancestor);
          break;
        } else if (balance < -1 && value > ancestor.right.value) {
          snapshot(`b < -1 and ${value} > ${ancestor.right.value} → RR case`, 7, { [ancestor.id]: 'fix' });
          snapshot(`left-rotate ${ancestor.value}`, 8, { [ancestor.id]: 'fix' });
          rotateLeft(ancestor);
          break;
        } else if (balance > 1) {
          snapshot(`b > 1 (inner on the left) → LR case`, 9, { [ancestor.id]: 'fix', [ancestor.left.id]: 'fix' });
          snapshot(`left-rotate child ${ancestor.left.value}`, 10, { [ancestor.id]: 'fix', [ancestor.left.id]: 'fix' });
          rotateLeft(ancestor.left);
          snapshot(`then right-rotate ${ancestor.value}`, 11, { [ancestor.id]: 'fix' });
          rotateRight(ancestor);
          break;
        } else if (balance < -1) {
          snapshot(`b < -1 (inner on the right) → RL case`, 12, { [ancestor.id]: 'fix', [ancestor.right.id]: 'fix' });
          snapshot(`right-rotate child ${ancestor.right.value}`, 13, { [ancestor.id]: 'fix', [ancestor.right.id]: 'fix' });
          rotateRight(ancestor.right);
          snapshot(`then left-rotate ${ancestor.value}`, 14, { [ancestor.id]: 'fix' });
          rotateLeft(ancestor);
          break;
        }
        ancestor = ancestor.parent;
      }
    };

    snapshot('Empty tree', 1);
    for (const value of values) insert(value);
    snapshot('✓ All insertions complete!', -1, {}, true);
    return steps;
  }
}
