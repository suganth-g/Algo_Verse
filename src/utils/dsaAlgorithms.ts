export type NodeState = 'default' | 'active' | 'visited' | 'done';

export interface VisualNode {
  id: string;
  label: string;
  value?: number;
  x: number;
  y: number;
  z: number;
  state: NodeState;
}

export interface VisualStep {
  layout: 'bars' | 'graph' | 'grid';
  nodes: VisualNode[];
  edges: [number, number][];
  operation: string;
  explanation: string;
  activeLine: number;
}

export interface AlgorithmModule {
  id: string;
  name: string;
  category: string;
  complexity: string;
  pseudocode: string[];
  steps: VisualStep[];
}

function buildSortingSteps(): VisualStep[] {
  const initial = [42, 18, 75, 30, 64, 12];
  const arr = [...initial];
  const steps: VisualStep[] = [];
  const n = arr.length;

  const toNodes = (a: number[], active: number[], sortedFrom: number): VisualNode[] =>
    a.map((v, idx) => ({
      id: `s-${idx}`,
      label: String(v),
      value: v,
      x: (idx - (n - 1) / 2) * 1.15,
      y: 0,
      z: 0,
      state: active.includes(idx) ? 'active' : idx >= sortedFrom ? 'done' : 'default',
    }));

  steps.push({
    layout: 'bars',
    nodes: toNodes(arr, [], n),
    edges: [],
    operation: 'INIT [42, 18, 75, 30, 64, 12]',
    explanation: 'Initial unsorted array of 6 elements.',
    activeLine: 0,
  });

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      steps.push({
        layout: 'bars',
        nodes: toNodes(arr, [j, j + 1], n - i),
        edges: [],
        operation: `COMPARE arr[${j}] (${arr[j]}) vs arr[${j + 1}] (${arr[j + 1]})`,
        explanation:
          arr[j] > arr[j + 1]
            ? `${arr[j]} > ${arr[j + 1]}, so we swap indices ${j} and ${j + 1}.`
            : `${arr[j]} <= ${arr[j + 1]}, already in order.`,
        activeLine: 2,
      });
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        steps.push({
          layout: 'bars',
          nodes: toNodes(arr, [j, j + 1], n - i),
          edges: [],
          operation: `SWAP(${j}, ${j + 1})`,
          explanation: `Swapped elements to [${arr.join(', ')}].`,
          activeLine: 3,
        });
      }
    }
  }

  steps.push({
    layout: 'bars',
    nodes: toNodes(arr, [], 0),
    edges: [],
    operation: 'SORTED',
    explanation: `Array is completely sorted: [${arr.join(', ')}].`,
    activeLine: 0,
  });

  return steps;
}

function buildBinarySearchSteps(): VisualStep[] {
  const arr = [10, 22, 35, 48, 56, 71, 88];
  const target = 56;
  const steps: VisualStep[] = [];
  let lo = 0;
  let hi = arr.length - 1;

  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    steps.push({
      layout: 'bars',
      nodes: arr.map((v, i) => ({
        id: `bs-${i}`,
        label: String(v),
        value: v,
        x: (i - 3) * 1.1,
        y: 0,
        z: 0,
        state: i === mid ? 'active' : i >= lo && i <= hi ? 'default' : 'visited',
      })),
      edges: [],
      operation: `lo=${lo}, hi=${hi}, mid=${mid} (val=${arr[mid]})`,
      explanation:
        arr[mid] === target
          ? `Target ${target} found at index ${mid}!`
          : arr[mid] < target
          ? `${arr[mid]} < ${target}, discard left half and set lo = ${mid + 1}.`
          : `${arr[mid]} > ${target}, discard right half and set hi = ${mid - 1}.`,
      activeLine: arr[mid] === target ? 2 : 3,
    });
    if (arr[mid] === target) break;
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return steps;
}

function buildGraphTraversal(isBfs: boolean): VisualStep[] {
  const baseNodes: [string, number, number, number][] = [
    ['A', 0, 1.8, 0],
    ['B', -1.8, 0.4, 0.4],
    ['C', 1.8, 0.4, -0.4],
    ['D', -2.6, -1.2, -0.2],
    ['E', -0.6, -1.2, 0.6],
    ['F', 1.8, -1.2, 0.2],
  ];
  const edges: [number, number][] = [
    [0, 1],
    [0, 2],
    [1, 3],
    [1, 4],
    [2, 5],
  ];
  const order = isBfs ? [0, 1, 2, 3, 4, 5] : [0, 1, 3, 4, 2, 5];

  return order.map((activeIdx, stepNum) => {
    const visited = new Set(order.slice(0, stepNum));
    return {
      layout: 'graph',
      nodes: baseNodes.map(([label, x, y, z], i) => ({
        id: `g-${label}`,
        label,
        x,
        y,
        z,
        state: i === activeIdx ? 'active' : visited.has(i) ? 'visited' : 'default',
      })),
      edges,
      operation: `${isBfs ? 'DEQUEUE' : 'POP'} & VISIT(${baseNodes[activeIdx][0]})`,
      explanation: isBfs
        ? `BFS explores level-by-level via a Queue. Visiting node ${baseNodes[activeIdx][0]}.`
        : `DFS explores deeply along each branch via recursion/Stack. Visiting node ${baseNodes[activeIdx][0]}.`,
      activeLine: 2,
    };
  });
}

export const DSA_MODULES: AlgorithmModule[] = [
  {
    id: 'array',
    name: 'Arrays',
    category: 'Linear',
    complexity: 'Access O(1) · Insert O(n)',
    pseudocode: ['arr = [12, 24, 36, 48, 60]', 'read arr[2] -> 36 (O(1))', 'shift right to insert at index 1'],
    steps: [
      {
        layout: 'bars',
        nodes: [12, 24, 36, 48, 60].map((v, i) => ({
          id: `arr-${i}`,
          label: String(v),
          value: v,
          x: (i - 2) * 1.2,
          y: 0,
          z: 0,
          state: i === 2 ? 'active' : 'default',
        })),
        edges: [],
        operation: 'READ arr[2] = 36',
        explanation: 'Contiguous memory allows direct O(1) offset lookup by index.',
        activeLine: 1,
      },
      {
        layout: 'bars',
        nodes: [12, 99, 24, 36, 48].map((v, i) => ({
          id: `arr2-${i}`,
          label: String(v),
          value: v,
          x: (i - 2) * 1.2,
          y: 0,
          z: 0,
          state: i === 1 ? 'active' : i > 1 ? 'visited' : 'default',
        })),
        edges: [],
        operation: 'INSERT 99 at index 1',
        explanation: 'Inserting at index 1 requires shifting trailing elements right in O(n) time.',
        activeLine: 2,
      },
    ],
  },
  {
    id: 'linked-list',
    name: 'Linked Lists',
    category: 'Linear',
    complexity: 'Insert Head O(1) · Search O(n)',
    pseudocode: ['head -> 10 -> 25 -> 40 -> null', 'newNode = Node(18)', '10.next = newNode; newNode.next = 25'],
    steps: [
      {
        layout: 'graph',
        nodes: [10, 25, 40].map((v, i) => ({
          id: `ll-${i}`,
          label: String(v),
          x: (i - 1) * 2.0,
          y: 0,
          z: 0,
          state: i === 0 ? 'active' : 'default',
        })),
        edges: [[0, 1], [1, 2]],
        operation: 'TRAVERSE HEAD (10)',
        explanation: 'Each node stores a value and pointer to the next node in memory.',
        activeLine: 0,
      },
      {
        layout: 'graph',
        nodes: [10, 18, 25, 40].map((v, i) => ({
          id: `ll2-${i}`,
          label: String(v),
          x: (i - 1.5) * 1.7,
          y: i === 1 ? 0.5 : 0,
          z: 0,
          state: i === 1 ? 'active' : 'visited',
        })),
        edges: [[0, 1], [1, 2], [2, 3]],
        operation: 'LINK 10 -> 18 -> 25',
        explanation: 'Splicing a new node only updates two next pointers in O(1) once positioned.',
        activeLine: 2,
      },
    ],
  },
  {
    id: 'stack',
    name: 'Stacks',
    category: 'Linear',
    complexity: 'Push O(1) · Pop O(1)',
    pseudocode: ['stack.push(15)', 'stack.push(30)', 'stack.push(45)', 'stack.pop() -> 45'],
    steps: [
      {
        layout: 'graph',
        nodes: [15, 30].map((v, i) => ({
          id: `st-${i}`,
          label: String(v),
          x: 0,
          y: i * 1.1 - 0.8,
          z: 0,
          state: i === 1 ? 'active' : 'default',
        })),
        edges: [[0, 1]],
        operation: 'PUSH(30)',
        explanation: 'LIFO (Last-In, First-Out): 30 sits on top of the stack.',
        activeLine: 1,
      },
      {
        layout: 'graph',
        nodes: [15, 30, 45].map((v, i) => ({
          id: `st2-${i}`,
          label: String(v),
          x: 0,
          y: i * 1.1 - 0.8,
          z: 0,
          state: i === 2 ? 'active' : 'default',
        })),
        edges: [[0, 1], [1, 2]],
        operation: 'PUSH(45) -> TOP = 45',
        explanation: '45 is pushed onto the top of the stack in O(1) time.',
        activeLine: 2,
      },
      {
        layout: 'graph',
        nodes: [15, 30].map((v, i) => ({
          id: `st3-${i}`,
          label: String(v),
          x: 0,
          y: i * 1.1 - 0.8,
          z: 0,
          state: i === 1 ? 'done' : 'default',
        })),
        edges: [[0, 1]],
        operation: 'POP() -> 45',
        explanation: 'Popped 45 from the top; 30 becomes the active top element.',
        activeLine: 3,
      },
    ],
  },
  {
    id: 'queue',
    name: 'Queues',
    category: 'Linear',
    complexity: 'Enqueue O(1) · Dequeue O(1)',
    pseudocode: ['queue.enqueue(10)', 'queue.enqueue(20)', 'queue.enqueue(30)', 'queue.dequeue() -> 10'],
    steps: [
      {
        layout: 'graph',
        nodes: [10, 20, 30].map((v, i) => ({
          id: `q-${i}`,
          label: String(v),
          x: (i - 1) * 1.6,
          y: 0,
          z: 0,
          state: i === 2 ? 'active' : 'default',
        })),
        edges: [[0, 1], [1, 2]],
        operation: 'ENQUEUE(30)',
        explanation: 'FIFO (First-In, First-Out): new elements join at the rear.',
        activeLine: 2,
      },
      {
        layout: 'graph',
        nodes: [20, 30].map((v, i) => ({
          id: `q2-${i}`,
          label: String(v),
          x: (i - 0.5) * 1.6,
          y: 0,
          z: 0,
          state: i === 0 ? 'done' : 'default',
        })),
        edges: [[0, 1]],
        operation: 'DEQUEUE() -> 10',
        explanation: 'Removed 10 from the front of the queue; 20 is now front.',
        activeLine: 3,
      },
    ],
  },
  {
    id: 'binary-tree',
    name: 'Binary Trees',
    category: 'Trees',
    complexity: 'Traversal O(n)',
    pseudocode: ['visit(node)', 'traverse(node.left)', 'traverse(node.right)'],
    steps: [
      {
        layout: 'graph',
        nodes: [
          { id: 't0', label: '1', x: 0, y: 1.5, z: 0, state: 'active' },
          { id: 't1', label: '2', x: -1.4, y: 0.2, z: 0.3, state: 'default' },
          { id: 't2', label: '3', x: 1.4, y: 0.2, z: -0.3, state: 'default' },
          { id: 't3', label: '4', x: -2.2, y: -1.1, z: 0.4, state: 'default' },
          { id: 't4', label: '5', x: -0.6, y: -1.1, z: -0.2, state: 'default' },
        ],
        edges: [[0, 1], [0, 2], [1, 3], [1, 4]],
        operation: 'PREORDER VISIT(1)',
        explanation: 'Visit root node 1 before descending into left and right subtrees.',
        activeLine: 0,
      },
      {
        layout: 'graph',
        nodes: [
          { id: 't0', label: '1', x: 0, y: 1.5, z: 0, state: 'visited' },
          { id: 't1', label: '2', x: -1.4, y: 0.2, z: 0.3, state: 'active' },
          { id: 't2', label: '3', x: 1.4, y: 0.2, z: -0.3, state: 'default' },
          { id: 't3', label: '4', x: -2.2, y: -1.1, z: 0.4, state: 'default' },
          { id: 't4', label: '5', x: -0.6, y: -1.1, z: -0.2, state: 'default' },
        ],
        edges: [[0, 1], [0, 2], [1, 3], [1, 4]],
        operation: 'DESCEND LEFT -> VISIT(2)',
        explanation: 'Traverse left child (node 2) recursively.',
        activeLine: 1,
      },
    ],
  },
  {
    id: 'bst',
    name: 'Binary Search Trees',
    category: 'Trees',
    complexity: 'Search O(h) · Balanced O(log n)',
    pseudocode: ['if target == node.val: return node', 'if target < node.val: go left', 'else: go right'],
    steps: [
      {
        layout: 'graph',
        nodes: [
          { id: 'b0', label: '50', x: 0, y: 1.5, z: 0, state: 'active' },
          { id: 'b1', label: '30', x: -1.5, y: 0.2, z: 0, state: 'default' },
          { id: 'b2', label: '70', x: 1.5, y: 0.2, z: 0, state: 'default' },
          { id: 'b3', label: '60', x: 0.8, y: -1.1, z: 0.3, state: 'default' },
          { id: 'b4', label: '80', x: 2.2, y: -1.1, z: -0.3, state: 'default' },
        ],
        edges: [[0, 1], [0, 2], [2, 3], [2, 4]],
        operation: 'SEARCH(60) at root 50',
        explanation: '60 > 50, so BST property directs search strictly right.',
        activeLine: 2,
      },
      {
        layout: 'graph',
        nodes: [
          { id: 'b0', label: '50', x: 0, y: 1.5, z: 0, state: 'visited' },
          { id: 'b1', label: '30', x: -1.5, y: 0.2, z: 0, state: 'default' },
          { id: 'b2', label: '70', x: 1.5, y: 0.2, z: 0, state: 'active' },
          { id: 'b3', label: '60', x: 0.8, y: -1.1, z: 0.3, state: 'default' },
          { id: 'b4', label: '80', x: 2.2, y: -1.1, z: -0.3, state: 'default' },
        ],
        edges: [[0, 1], [0, 2], [2, 3], [2, 4]],
        operation: 'COMPARE 60 < 70 -> GO LEFT',
        explanation: '60 < 70, move to left child.',
        activeLine: 1,
      },
      {
        layout: 'graph',
        nodes: [
          { id: 'b0', label: '50', x: 0, y: 1.5, z: 0, state: 'visited' },
          { id: 'b1', label: '30', x: -1.5, y: 0.2, z: 0, state: 'default' },
          { id: 'b2', label: '70', x: 1.5, y: 0.2, z: 0, state: 'visited' },
          { id: 'b3', label: '60', x: 0.8, y: -1.1, z: 0.3, state: 'done' },
          { id: 'b4', label: '80', x: 2.2, y: -1.1, z: -0.3, state: 'default' },
        ],
        edges: [[0, 1], [0, 2], [2, 3], [2, 4]],
        operation: 'FOUND(60)',
        explanation: 'Target 60 located in O(h) comparisons.',
        activeLine: 0,
      },
    ],
  },
  {
    id: 'heap',
    name: 'Heaps',
    category: 'Trees',
    complexity: 'Peek O(1) · Heapify O(log n)',
    pseudocode: ['insert(90) at leaf', 'while node > parent:', '  swap(node, parent)'],
    steps: [
      {
        layout: 'graph',
        nodes: [
          { id: 'h0', label: '85', x: 0, y: 1.5, z: 0, state: 'default' },
          { id: 'h1', label: '60', x: -1.4, y: 0.2, z: 0, state: 'default' },
          { id: 'h2', label: '70', x: 1.4, y: 0.2, z: 0, state: 'default' },
          { id: 'h3', label: '90', x: -2.1, y: -1.1, z: 0, state: 'active' },
        ],
        edges: [[0, 1], [0, 2], [1, 3]],
        operation: 'INSERT(90) -> SIFT UP',
        explanation: 'Inserted 90 at next complete-tree leaf; 90 > parent 60.',
        activeLine: 1,
      },
      {
        layout: 'graph',
        nodes: [
          { id: 'h0', label: '90', x: 0, y: 1.5, z: 0, state: 'done' },
          { id: 'h1', label: '85', x: -1.4, y: 0.2, z: 0, state: 'visited' },
          { id: 'h2', label: '70', x: 1.4, y: 0.2, z: 0, state: 'default' },
          { id: 'h3', label: '60', x: -2.1, y: -1.1, z: 0, state: 'default' },
        ],
        edges: [[0, 1], [0, 2], [1, 3]],
        operation: 'MAX-HEAP RESTORED (Root=90)',
        explanation: 'After sifting up twice, Max-Heap invariant holds at every node.',
        activeLine: 2,
      },
    ],
  },
  {
    id: 'graph',
    name: 'Graphs',
    category: 'Graphs',
    complexity: 'Adjacency List O(V + E)',
    pseudocode: ['V = {A, B, C, D, E, F}', 'E = {(A,B), (A,C), (B,D), (B,E), (C,F)}'],
    steps: buildGraphTraversal(true).slice(0, 2),
  },
  {
    id: 'bfs',
    name: 'BFS',
    category: 'Graphs',
    complexity: 'Time O(V + E) · Space O(V)',
    pseudocode: ['queue.push(start)', 'while queue not empty:', '  u = queue.shift(); visit neighbors'],
    steps: buildGraphTraversal(true),
  },
  {
    id: 'dfs',
    name: 'DFS',
    category: 'Graphs',
    complexity: 'Time O(V + E) · Space O(V)',
    pseudocode: ['dfs(u):', '  mark u visited', '  for v in adj[u]: if !visited[v]: dfs(v)'],
    steps: buildGraphTraversal(false),
  },
  {
    id: 'sorting',
    name: 'Sorting',
    category: 'Algorithms',
    complexity: 'Time O(n²) · Space O(1)',
    pseudocode: ['for i from 0 to n - 2:', '  for j from 0 to n - i - 2:', '    if arr[j] > arr[j + 1]:', '      swap(arr[j], arr[j + 1])'],
    steps: buildSortingSteps(),
  },
  {
    id: 'searching',
    name: 'Searching',
    category: 'Algorithms',
    complexity: 'Binary Search O(log n)',
    pseudocode: ['while lo <= hi:', '  mid = floor((lo + hi) / 2)', '  if arr[mid] == target: return mid', '  adjust lo or hi'],
    steps: buildBinarySearchSteps(),
  },
  {
    id: 'recursion',
    name: 'Recursion',
    category: 'Paradigms',
    complexity: 'Call Stack Depth O(n)',
    pseudocode: ['fact(n):', '  if n <= 1: return 1', '  return n * fact(n - 1)'],
    steps: [
      {
        layout: 'graph',
        nodes: [
          { id: 'r3', label: 'fact(3)', x: 0, y: -1.0, z: 0, state: 'visited' },
          { id: 'r2', label: 'fact(2)', x: 0, y: 0.1, z: 0, state: 'visited' },
          { id: 'r1', label: 'fact(1)=1', x: 0, y: 1.2, z: 0, state: 'active' },
        ],
        edges: [[0, 1], [1, 2]],
        operation: 'BASE CASE fact(1) -> 1',
        explanation: 'Call stack unwinds once base case n <= 1 is reached.',
        activeLine: 1,
      },
      {
        layout: 'graph',
        nodes: [
          { id: 'r3', label: 'fact(3)=6', x: 0, y: -1.0, z: 0, state: 'done' },
        ],
        edges: [],
        operation: 'UNWIND -> 3 * 2 * 1 = 6',
        explanation: 'Stack frames multiply results upward to return 6.',
        activeLine: 2,
      },
    ],
  },
  {
    id: 'dp',
    name: 'Dynamic Programming',
    category: 'Paradigms',
    complexity: 'Time O(n) · Space O(n)',
    pseudocode: ['dp[0] = 1, dp[1] = 1', 'for i from 2 to n:', '  dp[i] = dp[i - 1] + dp[i - 2]'],
    steps: [2, 3, 4, 5].map((idx) => {
      const vals = [1, 1, 2, 3, 5, 8];
      return {
        layout: 'bars',
        nodes: vals.slice(0, idx + 1).map((v, i) => ({
          id: `dp-${i}`,
          label: `dp[${i}]=${v}`,
          value: v * 10,
          x: (i - 2.5) * 1.2,
          y: 0,
          z: 0,
          state: i === idx ? 'active' : 'done',
        })),
        edges: [],
        operation: `dp[${idx}] = dp[${idx - 1}] + dp[${idx - 2}] = ${vals[idx]}`,
        explanation: `Bottom-up tabulation reuses overlapping subproblems to compute dp[${idx}] = ${vals[idx]}.`,
        activeLine: 2,
      };
    }),
  },
];
