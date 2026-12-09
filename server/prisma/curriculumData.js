export const DSA_CURRICULUM_MODULES = [
  {
    order: 1,
    slug: 'module-01-fundamentals',
    title: 'Module 01 – DSA Fundamentals',
    level: 'BEGINNER',
    estimatedMinutes: 90,
    prerequisiteSlugs: [],
    relatedSlugs: ['module-02-arrays-strings', 'module-08-recursion-backtracking'],
    description: 'Asymptotic notation (Big O, Omega, Theta), time & space complexity, best/average/worst cases, and recursion basics.',
    objectives: [
      'Distinguish between data structures and algorithms',
      'Analyze best, average, and worst-case time & space complexity',
      'Compare O(1), O(log n), O(n), O(n log n), O(n^2), O(2^n), and O(n!)',
    ],
    subTopics: [
      'Introduction to DSA',
      'Data structures vs algorithms',
      'Algorithm analysis',
      'Time complexity & Space complexity',
      'Big O, Big Omega, Big Theta notations',
      'Best, average and worst cases',
      'Recursion fundamentals',
    ],
    lessons: [
      {
        slug: 'asymptotic-complexity-analysis',
        title: 'Algorithm Analysis & Asymptotic Notation',
        status: 'PUBLISHED',
        durationM: 20,
        objectives: [
          'Define Big O (upper bound), Big Omega (lower bound), and Big Theta (tight bound)',
          'Determine loop and auxiliary space complexity accurately',
        ],
        contentMd: `### Why Asymptotic Analysis Matters
Hardware speeds vary, so we measure how operations and memory scale with input size \`n\`.

- **Big O — O(g(n))**: Asymptotic upper bound (worst-case growth ceiling).
- **Big Omega — Ω(g(n))**: Asymptotic lower bound (best-case floor).
- **Big Theta — Θ(g(n))**: Tight bound when upper and lower growth rates match.

### Real-World Application
Database query planners and high-frequency routing engines evaluate asymptotic bounds to guarantee latency under 10M+ records.`,
        mistakes: [
          'Confusing O(n) worst-case with average-case behavior without stating assumptions.',
          'Ignoring recursion call stack memory when reporting space complexity.',
        ],
        interviewTips: [
          'Always state both Time and Auxiliary Space complexity explicitly after writing code.',
          'Mention input size constraints (e.g., n <= 10^5 implies O(n log n) or better).',
        ],
        codeExamples: {
          explanation: 'Binary search halves the search interval on every comparison, yielding logarithmic O(log n) time and O(1) iterative space.',
          timeComplexity: 'O(log n) worst/avg, O(1) best',
          spaceComplexity: 'O(1) iterative',
          testCases: [
            { input: 'nums = [2, 5, 8, 12, 16], target = 12', output: '3' },
            { input: 'nums = [2, 5, 8, 12, 16], target = 9', output: '-1' },
          ],
          javascript: `function binarySearch(nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
          python: `def binary_search(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
          cpp: `int binarySearch(const vector<int>& nums, int target) {
    int lo = 0, hi = (int)nums.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
          java: `int binarySearch(int[] nums, int target) {
    int lo = 0, hi = nums.length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
        },
        exercises: [
          { prompt: 'Determine time complexity of nested loops where inner loop halves j each step: for(i=0..n) for(j=n; j>0; j/=2)', hint: 'O(n log n)' },
        ],
        quiz: {
          title: 'Asymptotic Analysis Check',
          questions: [
            {
              prompt: 'Which notation represents an asymptotic tight bound?',
              type: 'SINGLE_CHOICE',
              difficulty: 'EASY',
              explanation: 'Big Theta (Θ) bounds an algorithm from both above and below.',
              options: [
                { label: 'Big Theta (Θ)', isCorrect: true },
                { label: 'Big O (O)', isCorrect: false },
                { label: 'Little o (o)', isCorrect: false },
              ],
            },
            {
              prompt: 'Select all complexities that grow strictly slower than O(n^2) for large n.',
              type: 'MULTI_SELECT',
              difficulty: 'MEDIUM',
              explanation: 'O(1), O(log n), and O(n log n) all grow strictly slower than quadratic O(n^2).',
              options: [
                { label: 'O(log n)', isCorrect: true },
                { label: 'O(n log n)', isCorrect: true },
                { label: 'O(2^n)', isCorrect: false },
                { label: 'O(n!)', isCorrect: false },
              ],
            },
            {
              prompt: 'True or False: Recursive depth contributes to auxiliary space complexity.',
              type: 'TRUE_FALSE',
              difficulty: 'EASY',
              explanation: 'Each active recursive frame consumes call-stack space.',
              options: [
                { label: 'True', isCorrect: true },
                { label: 'False', isCorrect: false },
              ],
            },
          ],
        },
      },
      {
        slug: 'recursion-fundamentals-draft',
        title: 'Recursion Call Stack & Recurrence Relations',
        status: 'DRAFT',
        durationM: 25,
        objectives: ['Trace call stacks and base cases'],
        contentMd: 'Draft lesson scheduled for curriculum expansion.',
      },
    ],
  },
  {
    order: 2,
    slug: 'module-02-arrays-strings',
    title: 'Module 02 – Arrays and Strings',
    level: 'BEGINNER',
    estimatedMinutes: 120,
    prerequisiteSlugs: ['module-01-fundamentals'],
    relatedSlugs: ['module-04-hashing', 'module-05-two-pointers-sliding-window'],
    description: '1D/2D arrays, matrix traversal, prefix sums, difference arrays, Kadane’s algorithm, and string frequency patterns.',
    objectives: ['Compute range sums in O(1) via prefix sums', 'Find maximum subarray sum using Kadane’s algorithm'],
    subTopics: ['1D & 2D arrays', 'Matrix operations', 'Prefix sums', 'Difference arrays', "Kadane's algorithm", 'String matching & frequency'],
    lessons: [
      {
        slug: 'kadanes-and-prefix-sums',
        title: "Prefix Sums & Kadane's Maximum Subarray",
        status: 'PUBLISHED',
        durationM: 25,
        objectives: ['Precompute prefix sums in O(n)', "Implement Kadane's algorithm in O(n) time and O(1) space"],
        contentMd: `### Kadane's Algorithm Intuition
At each index \`i\`, the maximum subarray ending at \`i\` is either \`nums[i]\` itself (starting fresh) or \`currentSum + nums[i]\` (extending the prior subarray).`,
        mistakes: ['Initializing bestSum to 0 instead of nums[0] when all array values are negative.'],
        interviewTips: ['Always verify behavior on all-negative arrays like [-5, -2, -9].'],
        codeExamples: {
          explanation: 'Single-pass dynamic state keeping current running sum and global maximum.',
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(1)',
          testCases: [{ input: '[-2,1,-3,4,-1,2,1,-5,4]', output: '6' }],
          javascript: `function maxSubArray(nums) {
  let curr = nums[0], best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    curr = Math.max(nums[i], curr + nums[i]);
    best = Math.max(best, curr);
  }
  return best;
}`,
          python: `def max_sub_array(nums: list[int]) -> int:
    curr = best = nums[0]
    for x in nums[1:]:
        curr = max(x, curr + x)
        best = max(best, curr)
    return best`,
          cpp: `int maxSubArray(const vector<int>& nums) {
    int curr = nums[0], best = nums[0];
    for (size_t i = 1; i < nums.size(); ++i) {
        curr = max(nums[i], curr + nums[i]);
        best = max(best, curr);
    }
    return best;
}`,
          java: `int maxSubArray(int[] nums) {
    int curr = nums[0], best = nums[0];
    for (int i = 1; i < nums.length; i++) {
        curr = Math.max(nums[i], curr + nums[i]);
        best = Math.max(best, curr);
    }
    return best;
}`,
        },
        quiz: {
          title: 'Arrays & Kadane Check',
          questions: [
            {
              prompt: 'What does this function return for [-3, -1, -4]?',
              type: 'CODE_OUTPUT',
              difficulty: 'MEDIUM',
              codeSnippet: 'maxSubArray([-3, -1, -4])',
              explanation: 'Initializing curr = best = nums[0] correctly yields -1.',
              options: [
                { label: '-1', isCorrect: true },
                { label: '0', isCorrect: false },
                { label: '-8', isCorrect: false },
              ],
            },
          ],
        },
      },
    ],
  },
  {
    order: 3,
    slug: 'module-03-searching-sorting',
    title: 'Module 03 – Searching and Sorting',
    level: 'BEGINNER',
    estimatedMinutes: 150,
    prerequisiteSlugs: ['module-02-arrays-strings'],
    relatedSlugs: ['module-10-heaps'],
    description: 'Linear/binary search, lower/upper bounds, search on answer, and comparison + non-comparison sorting.',
    objectives: ['Contrast O(n^2) vs O(n log n) vs linear-time sorts', 'Understand sorting stability'],
    subTopics: ['Linear & Binary search', 'Lower/Upper bound', 'Search on answer', 'Bubble/Selection/Insertion', 'Merge/Quick/Heap sort', 'Counting/Radix/Bucket sort'],
    lessons: [
      {
        slug: 'merge-sort-and-stability',
        title: 'Merge Sort, Complexity & Stability',
        status: 'PUBLISHED',
        durationM: 30,
        objectives: ['Implement divide-and-conquer Merge Sort', 'Explain why Merge Sort is stable while Quick Sort is typically unstable'],
        contentMd: `### Divide & Conquer Sorting
Merge Sort splits the array in half, recursively sorts both halves, and merges them in linear time. Because equal keys preserve left-before-right order during merge, Merge Sort is **stable** and guarantees **O(n log n)** worst-case time.`,
        codeExamples: {
          explanation: 'Divides array into halves and merges sorted subarrays stably.',
          timeComplexity: 'O(n log n) always',
          spaceComplexity: 'O(n) auxiliary',
          testCases: [{ input: '[5, 2, 9, 1]', output: '[1, 2, 5, 9]' }],
          javascript: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  const out = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    out.push(left[i] <= right[j] ? left[i++] : right[j++]);
  }
  return out.concat(left.slice(i), right.slice(j));
}`,
          python: `def merge_sort(arr: list[int]) -> list[int]:
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left, right = merge_sort(arr[:mid]), merge_sort(arr[mid:])
    res, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            res.append(left[i]); i += 1
        else:
            res.append(right[j]); j += 1
    return res + left[i:] + right[j:]`,
          cpp: `void merge(vector<int>& a, int l, int m, int r) {
    vector<int> L(a.begin()+l, a.begin()+m+1), R(a.begin()+m+1, a.begin()+r+1);
    size_t i = 0, j = 0; int k = l;
    while (i < L.size() && j < R.size()) a[k++] = (L[i] <= R[j]) ? L[i++] : R[j++];
    while (i < L.size()) a[k++] = L[i++];
    while (j < R.size()) a[k++] = R[j++];
}`,
          java: `void merge(int[] a, int l, int m, int r) {
    int[] L = Arrays.copyOfRange(a, l, m + 1);
    int[] R = Arrays.copyOfRange(a, m + 1, r + 1);
    int i = 0, j = 0, k = l;
    while (i < L.length && j < R.length) a[k++] = (L[i] <= R[j]) ? L[i++] : R[j++];
    while (i < L.length) a[k++] = L[i++];
    while (j < R.length) a[k++] = R[j++];
}`,
        },
      },
    ],
  },
  {
    order: 4,
    slug: 'module-04-hashing',
    title: 'Module 04 – Hashing',
    level: 'BEGINNER',
    estimatedMinutes: 80,
    prerequisiteSlugs: ['module-02-arrays-strings'],
    relatedSlugs: ['module-02-arrays-strings'],
    description: 'Hash functions, hash tables, chaining vs open addressing, frequency counting, and O(1) lookup algorithms.',
    objectives: ['Resolve collisions via separate chaining or linear probing'],
    subTopics: ['Hash functions', 'Hash maps & sets', 'Collision handling', 'Chaining & Open addressing', 'Frequency counting'],
    lessons: [
      {
        slug: 'hashing-collisions-draft',
        title: 'Hash Tables & Collision Resolution',
        status: 'DRAFT',
        durationM: 20,
        objectives: ['Compare chaining and open addressing'],
        contentMd: 'Draft lesson scheduled for curriculum expansion.',
      },
    ],
  },
  {
    order: 5,
    slug: 'module-05-two-pointers-sliding-window',
    title: 'Module 05 – Two Pointers and Sliding Window',
    level: 'INTERMEDIATE',
    estimatedMinutes: 100,
    prerequisiteSlugs: ['module-02-arrays-strings', 'module-04-hashing'],
    relatedSlugs: ['module-06-linked-lists'],
    description: 'Opposite-direction pointers, fast/slow pointers, fixed and variable sliding windows.',
    objectives: ['Shrink O(n^2) subarray scans into O(n) sliding windows'],
    subTopics: ['Opposite-direction pointers', 'Fast and slow pointers', 'Fixed sliding window', 'Variable sliding window'],
    lessons: [
      {
        slug: 'sliding-window-pattern-draft',
        title: 'Variable-Size Sliding Window Invariant',
        status: 'DRAFT',
        durationM: 25,
        objectives: ['Maintain window invariants'],
        contentMd: 'Draft lesson scheduled for curriculum expansion.',
      },
    ],
  },
  {
    order: 6,
    slug: 'module-06-linked-lists',
    title: 'Module 06 – Linked Lists',
    level: 'INTERMEDIATE',
    estimatedMinutes: 110,
    prerequisiteSlugs: ['module-05-two-pointers-sliding-window'],
    relatedSlugs: ['module-07-stacks-queues'],
    description: 'Singly, doubly, circular lists, reversal, Floyd cycle detection, middle node, and merging lists.',
    objectives: ['Reverse a linked list in-place in O(1) space', 'Detect cycles using fast & slow pointers'],
    subTopics: ['Singly & Doubly linked lists', 'Circular linked lists', 'Reversal', 'Cycle detection', 'Merge two sorted lists'],
    lessons: [
      {
        slug: 'linked-list-reversal-cycle',
        title: 'In-Place Reversal & Floyd Cycle Detection',
        status: 'PUBLISHED',
        durationM: 25,
        objectives: ['Reverse pointer links cleanly', 'Prove Floyd cycle detection convergence'],
        contentMd: `### Pointer Manipulation
Maintain \`prev\`, \`curr\`, and \`next\` references so no trailing list nodes are lost when reversing links.`,
        codeExamples: {
          explanation: 'Iterative three-pointer reversal in O(n) time and O(1) auxiliary space.',
          timeComplexity: 'O(n)',
          spaceComplexity: 'O(1)',
          testCases: [{ input: '1 -> 2 -> 3 -> null', output: '3 -> 2 -> 1 -> null' }],
          javascript: `function reverseList(head) {
  let prev = null, curr = head;
  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}`,
          python: `def reverse_list(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev`,
          cpp: `ListNode* reverseList(ListNode* head) {
    ListNode *prev = nullptr, *curr = head;
    while (curr) {
        ListNode* nxt = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nxt;
    }
    return prev;
}`,
          java: `ListNode reverseList(ListNode head) {
    ListNode prev = null, curr = head;
    while (curr != null) {
        ListNode next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
}`,
        },
      },
    ],
  },
  {
    order: 7,
    slug: 'module-07-stacks-queues',
    title: 'Module 07 – Stacks and Queues',
    level: 'INTERMEDIATE',
    estimatedMinutes: 105,
    prerequisiteSlugs: ['module-06-linked-lists'],
    relatedSlugs: ['module-09-trees-bst'],
    description: 'Stacks, circular queues, deques, monotonic stacks/queues, and infix/postfix expression evaluation.',
    objectives: ['Apply monotonic stacks to Next Greater Element problems in O(n)'],
    subTopics: ['Stack & Queue operations', 'Circular queue & Deque', 'Monotonic stack & queue', 'Expression evaluation'],
    lessons: [
      { slug: 'monotonic-stack-draft', title: 'Monotonic Stack Patterns', status: 'DRAFT', durationM: 25, objectives: ['Solve span and histogram problems'], contentMd: 'Draft lesson scheduled for curriculum expansion.' },
    ],
  },
  {
    order: 8,
    slug: 'module-08-recursion-backtracking',
    title: 'Module 08 – Recursion and Backtracking',
    level: 'INTERMEDIATE',
    estimatedMinutes: 130,
    prerequisiteSlugs: ['module-01-fundamentals'],
    relatedSlugs: ['module-13-dynamic-programming'],
    description: 'Recursion trees, subsets, permutations, combinations, N-Queens, Sudoku solver, and maze paths.',
    objectives: ['Model choice-explore-unchoose backtracking templates'],
    subTopics: ['Recursion trees & Call stack', 'Subsets & Permutations', 'Combinations', 'N-Queens & Sudoku', 'Maze problems'],
    lessons: [
      { slug: 'backtracking-subsets-draft', title: 'Backtracking Decision Trees', status: 'DRAFT', durationM: 30, objectives: ['Prune invalid branches early'], contentMd: 'Draft lesson scheduled for curriculum expansion.' },
    ],
  },
  {
    order: 9,
    slug: 'module-09-trees-bst',
    title: 'Module 09 – Trees and Binary Search Trees',
    level: 'INTERMEDIATE',
    estimatedMinutes: 160,
    prerequisiteSlugs: ['module-07-stacks-queues', 'module-08-recursion-backtracking'],
    relatedSlugs: ['module-10-heaps', 'module-11-graphs'],
    description: 'Binary trees, DFS/BFS traversals, height, diameter, LCA, BST operations, and AVL balancing fundamentals.',
    objectives: ['Implement Preorder, Inorder, Postorder, and Level-order traversals'],
    subTopics: ['Preorder/Inorder/Postorder', 'Level-order traversal', 'Diameter & LCA', 'BST insert & delete', 'AVL fundamentals'],
    lessons: [
      { slug: 'tree-traversals-draft', title: 'Tree Traversals & LCA', status: 'DRAFT', durationM: 30, objectives: ['Traverse trees recursively and iteratively'], contentMd: 'Draft lesson scheduled for curriculum expansion.' },
    ],
  },
  {
    order: 10,
    slug: 'module-10-heaps',
    title: 'Module 10 – Heaps',
    level: 'INTERMEDIATE',
    estimatedMinutes: 95,
    prerequisiteSlugs: ['module-09-trees-bst'],
    relatedSlugs: ['module-11-graphs'],
    description: 'Min/max heaps, array representation, O(n) heapify, heap sort, Top-K elements, and Merge K sorted lists.',
    objectives: ['Build a binary heap in O(n) time'],
    subTopics: ['Min & Max heap', 'Heapify & Heap sort', 'Priority queues', 'Top K & Merge K lists'],
    lessons: [
      { slug: 'heapify-top-k-draft', title: 'Binary Heaps & Top-K Selection', status: 'DRAFT', durationM: 25, objectives: ['Maintain heap invariant on push/pop'], contentMd: 'Draft lesson scheduled for curriculum expansion.' },
    ],
  },
  {
    order: 11,
    slug: 'module-11-graphs',
    title: 'Module 11 – Graphs',
    level: 'ADVANCED',
    estimatedMinutes: 200,
    prerequisiteSlugs: ['module-09-trees-bst', 'module-10-heaps'],
    relatedSlugs: ['module-14-advanced-ds', 'module-15-advanced-algorithms'],
    description: 'BFS, DFS, topological sort, Dijkstra, Bellman-Ford, Floyd-Warshall, Prim, Kruskal, DSU, and SCCs.',
    objectives: ['Compute shortest paths in weighted and unweighted graphs'],
    subTopics: ['Adjacency matrix & list', 'BFS & DFS', 'Topological sort', 'Dijkstra / Bellman-Ford / Floyd-Warshall', 'Prim & Kruskal', 'DSU & SCC'],
    lessons: [
      {
        slug: 'dijkstra-shortest-path',
        title: "Dijkstra's Shortest Path Algorithm",
        status: 'PUBLISHED',
        durationM: 35,
        objectives: ['Compute single-source shortest paths for non-negative edge weights in O((V + E) log V)'],
        contentMd: `### Greedy Relaxation with Priority Queue
Dijkstra expands the closest unvisited vertex and relaxes outgoing edges. Because edge weights are non-negative, once a node is popped with minimum distance, its shortest distance is final.`,
        mistakes: ['Using Dijkstra when negative edge weights exist (use Bellman-Ford instead).'],
        codeExamples: {
          explanation: 'Min-heap greedy edge relaxation over adjacency list.',
          timeComplexity: 'O((V + E) log V)',
          spaceComplexity: 'O(V + E)',
          testCases: [{ input: 'n = 4, src = 0, edges = [[0,1,4],[0,2,1],[2,1,2],[1,3,1]]', output: '[0, 3, 1, 4]' }],
          javascript: `function dijkstra(n, adj, src) {
  const dist = Array(n).fill(Infinity);
  dist[src] = 0;
  const pq = [[0, src]];
  while (pq.length) {
    pq.sort((a, b) => a[0] - b[0]);
    const [d, u] = pq.shift();
    if (d > dist[u]) continue;
    for (const [v, w] of adj[u]) {
      if (d + w < dist[v]) {
        dist[v] = d + w;
        pq.push([dist[v], v]);
      }
    }
  }
  return dist;
}`,
          python: `import heapq
def dijkstra(n: int, adj, src: int) -> list[int]:
    dist = [float('inf')] * n
    dist[src] = 0
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return dist`,
          cpp: `vector<int> dijkstra(int n, const vector<vector<pair<int,int>>>& adj, int src) {
    vector<int> dist(n, INT_MAX);
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
    dist[src] = 0; pq.push({0, src});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) {
            if (d + w < dist[v]) { dist[v] = d + w; pq.push({dist[v], v}); }
        }
    }
    return dist;
}`,
          java: `int[] dijkstra(int n, List<int[]>[] adj, int src) {
    int[] dist = new int[n];
    Arrays.fill(dist, Integer.MAX_VALUE);
    PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
    dist[src] = 0; pq.add(new int[]{0, src});
    while (!pq.isEmpty()) {
        int[] cur = pq.poll();
        if (cur[0] > dist[cur[1]]) continue;
        for (int[] e : adj[cur[1]]) {
            if (cur[0] + e[1] < dist[e[0]]) {
                dist[e[0]] = cur[0] + e[1];
                pq.add(new int[]{dist[e[0]], e[0]});
            }
        }
    }
    return dist;
}`,
        },
      },
    ],
  },
  {
    order: 12,
    slug: 'module-12-greedy',
    title: 'Module 12 – Greedy Algorithms',
    level: 'ADVANCED',
    estimatedMinutes: 90,
    prerequisiteSlugs: ['module-03-searching-sorting'],
    relatedSlugs: ['module-13-dynamic-programming'],
    description: 'Activity selection, interval scheduling, fractional knapsack, job sequencing, Huffman coding, minimum platforms.',
    objectives: ['Verify greedy choice property via exchange arguments'],
    subTopics: ['Activity selection', 'Interval scheduling', 'Fractional knapsack', 'Huffman coding', 'Minimum platforms'],
    lessons: [
      { slug: 'interval-scheduling-draft', title: 'Greedy Interval Scheduling', status: 'DRAFT', durationM: 25, objectives: ['Sort intervals by earliest finish time'], contentMd: 'Draft lesson scheduled for curriculum expansion.' },
    ],
  },
  {
    order: 13,
    slug: 'module-13-dynamic-programming',
    title: 'Module 13 – Dynamic Programming',
    level: 'ADVANCED',
    estimatedMinutes: 240,
    prerequisiteSlugs: ['module-08-recursion-backtracking'],
    relatedSlugs: ['module-12-greedy'],
    description: 'Memoization, tabulation, 0/1 & unbounded knapsack, LIS, LCS, Edit Distance, Grid/Interval/Tree/Bitmask DP.',
    objectives: ['Identify overlapping subproblems and define state transitions'],
    subTopics: ['Memoization & Tabulation', 'House robber & Knapsack', 'LIS & LCS & Edit Distance', 'Grid/Interval/Tree/Bitmask DP'],
    lessons: [
      {
        slug: 'knapsack-01-dp',
        title: '0/1 Knapsack: Memoization to Tabulation',
        status: 'PUBLISHED',
        durationM: 35,
        objectives: ['Derive the 2D and 1D space-optimized 0/1 Knapsack recurrence'],
        contentMd: `### State Transition
Let \`dp[w]\` represent the maximum value achievable with capacity \`w\`. Iterating capacity **backward** from \`W\` down to \`wt[i]\` guarantees each item is used at most once.`,
        codeExamples: {
          explanation: 'Space-optimized 1D bottom-up DP iterating weight capacity in reverse.',
          timeComplexity: 'O(N * W)',
          spaceComplexity: 'O(W)',
          testCases: [{ input: 'wt=[1,3,4,5], val=[1,4,5,7], W=7', output: '9' }],
          javascript: `function knapsack01(wt, val, W) {
  const dp = Array(W + 1).fill(0);
  for (let i = 0; i < wt.length; i++) {
    for (let w = W; w >= wt[i]; w--) {
      dp[w] = Math.max(dp[w], val[i] + dp[w - wt[i]]);
    }
  }
  return dp[W];
}`,
          python: `def knapsack_01(wt: list[int], val: list[int], W: int) -> int:
    dp = [0] * (W + 1)
    for i in range(len(wt)):
        for w in range(W, wt[i] - 1, -1):
            dp[w] = max(dp[w], val[i] + dp[w - wt[i]])
    return dp[W]`,
          cpp: `int knapsack01(const vector<int>& wt, const vector<int>& val, int W) {
    vector<int> dp(W + 1, 0);
    for (size_t i = 0; i < wt.size(); ++i)
        for (int w = W; w >= wt[i]; --w)
            dp[w] = max(dp[w], val[i] + dp[w - wt[i]]);
    return dp[W];
}`,
          java: `int knapsack01(int[] wt, int[] val, int W) {
    int[] dp = new int[W + 1];
    for (int i = 0; i < wt.length; i++)
        for (int w = W; w >= wt[i]; w--)
            dp[w] = Math.max(dp[w], val[i] + dp[w - wt[i]]);
    return dp[W];
}`,
        },
      },
    ],
  },
  {
    order: 14,
    slug: 'module-14-advanced-ds',
    title: 'Module 14 – Advanced Data Structures',
    level: 'EXPERT',
    estimatedMinutes: 180,
    prerequisiteSlugs: ['module-09-trees-bst', 'module-11-graphs'],
    relatedSlugs: ['module-15-advanced-algorithms'],
    description: 'Trie, Disjoint Set Union (Union-Find), Segment Tree, Fenwick Tree (BIT), Sparse Table, and Ordered Sets.',
    objectives: ['Answer range queries and point updates in O(log n)'],
    subTopics: ['Trie', 'Disjoint Set Union', 'Segment tree', 'Fenwick tree', 'Sparse table', 'Ordered sets'],
    lessons: [
      { slug: 'segment-tree-draft', title: 'Segment Trees & Lazy Propagation', status: 'DRAFT', durationM: 40, objectives: ['Handle range sum and range min queries'], contentMd: 'Draft lesson scheduled for curriculum expansion.' },
    ],
  },
  {
    order: 15,
    slug: 'module-15-advanced-algorithms',
    title: 'Module 15 – Advanced Algorithms',
    level: 'EXPERT',
    estimatedMinutes: 190,
    prerequisiteSlugs: ['module-11-graphs', 'module-14-advanced-ds'],
    relatedSlugs: ['module-14-advanced-ds'],
    description: 'KMP, Rabin-Karp, Z-algorithm, string hashing, Tarjan, Kosaraju, network flow, and bipartite matching.',
    objectives: ['Match patterns in O(n + m) via KMP prefix functions'],
    subTopics: ['KMP & Z algorithm', 'Rabin-Karp & String hashing', 'Tarjan & Kosaraju', 'Network flow & Bipartite matching'],
    lessons: [
      { slug: 'kmp-string-matching-draft', title: 'KMP Prefix Function & Pattern Matching', status: 'DRAFT', durationM: 35, objectives: ['Build LPS array in linear time'], contentMd: 'Draft lesson scheduled for curriculum expansion.' },
    ],
  },
  {
    order: 16,
    slug: 'module-16-bit-manipulation-math',
    title: 'Module 16 – Bit Manipulation and Mathematics',
    level: 'ADVANCED',
    estimatedMinutes: 115,
    prerequisiteSlugs: ['module-01-fundamentals'],
    relatedSlugs: ['module-13-dynamic-programming'],
    description: 'Bitwise operators, bitmasking, Brian Kernighan bit count, GCD/LCM, Sieve of Eratosthenes, fast exponentiation, combinatorics.',
    objectives: ['Compute a^b mod m in O(log b) via binary exponentiation'],
    subTopics: ['Bitwise ops & Bit masking', 'Counting set bits & Power of 2', 'GCD/LCM & Sieve of Eratosthenes', 'Modular arithmetic & Fast exponentiation'],
    lessons: [
      { slug: 'bitmasking-sieve-draft', title: 'Bitmasking & Sieve of Eratosthenes', status: 'DRAFT', durationM: 25, objectives: ['Generate primes up to N in O(N log log N)'], contentMd: 'Draft lesson scheduled for curriculum expansion.' },
    ],
  },
];
