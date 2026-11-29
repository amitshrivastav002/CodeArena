interface Concept { idea: string; complexity: string; pitfall: string }

const arrays: Concept = { idea: 'Scan once, keeping only the state you need (running sum, max, previous value).', complexity: 'O(n) time, O(1) extra space', pitfall: 'Off-by-one on loop bounds, and empty or single-element input.' }
const strings: Concept = { idea: 'Treat the string as an array of characters; count with a map or compare from both ends.', complexity: 'O(n) time, O(k) space for k distinct characters', pitfall: 'Case, spaces and Unicode; building strings with += in a loop.' }
const stack: Concept = { idea: 'Push what is still open, pop when it is resolved (last in, first out).', complexity: 'O(n) time, O(n) space', pitfall: 'Popping an empty stack, and leftover items at the end.' }
const dp: Concept = { idea: 'Define the state, write the recurrence, then fill a table (or memoize) from the base cases.', complexity: 'O(states × transitions) time, often reducible to O(n) space', pitfall: 'Wrong base case, or the iteration order not matching dependencies.' }
const tree: Concept = { idea: 'Recurse on left and right subtrees and combine the results (DFS), or use a queue for level order.', complexity: 'O(n) time, O(h) space for height h', pitfall: 'Forgetting the null node base case.' }
const graph: Concept = { idea: 'Use BFS for shortest paths on unweighted graphs and DFS for exploring or connectivity; track visited nodes.', complexity: 'O(V + E) time, O(V) space', pitfall: 'Not marking nodes visited, which causes infinite loops on cycles.' }
const search: Concept = { idea: 'Halve the search range each step while keeping the answer inside it.', complexity: 'O(log n) time, O(1) space', pitfall: 'Infinite loops from lo/hi updates, and overflow in (lo + hi) / 2.' }

// Keys are lower-cased tag names.
const concepts: Record<string, Concept> = {
  array: arrays, arrays, string: strings, strings, 'string manipulation': strings,
  'hash map': { idea: 'Trade memory for speed: store what you have seen so each lookup is O(1).', complexity: 'O(n) time, O(n) space', pitfall: 'Counting an element against itself, and duplicate keys overwriting values.' },
  'two pointers': { idea: 'Move two indices toward each other (or at different speeds) instead of using nested loops.', complexity: 'O(n) time, O(1) space', pitfall: 'The input often has to be sorted first, and the pointer movement rule must always make progress.' },
  'sliding window': { idea: 'Grow the window on the right, and shrink it from the left when it becomes invalid.', complexity: 'O(n) time, O(k) space', pitfall: 'Updating the best answer at the wrong moment, and not shrinking until valid again.' },
  'linked list': { idea: 'Rewire next pointers with prev/curr variables, or use fast and slow pointers.', complexity: 'O(n) time, O(1) space', pitfall: 'Losing the next node before reassigning, and null checks on head and tail.' },
  stack, 'stack & queue': stack, 'monotonic stack': { idea: 'Keep the stack sorted so each element is pushed and popped once.', complexity: 'O(n) time, O(n) space', pitfall: 'Using < instead of <= when popping, which breaks ties.' },
  deque: stack,
  'binary search': search, searching: search, 'searching & sorting': search,
  sorting: { idea: 'Sort first, so equal or neighboring items can be handled in one pass.', complexity: 'O(n log n) time', pitfall: 'Sorting changes the original indices, and comparator mistakes.' },
  'dynamic programming': dp, '1d dp': dp, '2d dp': dp, knapsack: dp, 'unbounded knapsack': dp, 'interval dp': dp,
  recursion: { idea: 'Solve a smaller copy of the same problem and trust it returns the right answer.', complexity: 'Depends on the number of calls: O(n) for linear, O(2^n) for branching', pitfall: 'A missing base case causes a stack overflow.' },
  'recursion & backtracking': { idea: 'Choose, explore, then undo the choice, so every option is tried exactly once.', complexity: 'Often O(2^n) or O(n!) time, O(n) recursion depth', pitfall: 'Forgetting to undo the choice, and saving a path by reference instead of a copy.' },
  backtracking: { idea: 'Choose, explore, then undo the choice, so every option is tried exactly once.', complexity: 'Often O(2^n) or O(n!) time, O(n) recursion depth', pitfall: 'Forgetting to undo the choice, and saving a path by reference instead of a copy.' },
  'trees & graphs': tree, 'binary tree': tree, 'binary search tree': tree, dfs: tree, bfs: graph, graph,
  'divide and conquer': { idea: 'Split the input, solve the halves independently, then merge the answers.', complexity: 'Typically O(n log n) time', pitfall: 'An expensive merge step and uneven splits.' },
  heap: { idea: 'A priority queue gives the smallest or largest item in O(log n).', complexity: 'O(n log k) time, O(k) space', pitfall: 'Min-heap vs max-heap confusion.' },
  math: { idea: 'Look for a pattern or formula before looping, and use modulo and division carefully.', complexity: 'Often O(1) or O(log n)', pitfall: 'Integer overflow, negative numbers and division by zero.' },
  matrix: { idea: 'Walk rows and columns with index math, and use direction arrays for neighbors.', complexity: 'O(rows × cols) time', pitfall: 'Swapping row and column, and going out of bounds.' },
}

export default function ConceptGuide({ tags }: { tags: string[] }) {
  const seen = new Set<Concept>()
  const items = tags.flatMap((t) => {
    const c = concepts[t.toLowerCase()]
    if (!c || seen.has(c)) return []
    seen.add(c)
    return [{ tag: t, ...c }]
  })
  if (!items.length) return null
  return (
    <details className="mt-4">
      <summary className="cursor-pointer font-medium">Concepts &amp; complexity</summary>
      <div className="mt-2 space-y-3">
        {items.map((c) => (
          <div key={c.tag} className="rounded-xl border border-slate-200 bg-white p-3 text-sm">
            <p className="font-medium text-cyan-300">{c.tag}</p>
            <p className="mt-1">{c.idea}</p>
            <p className="mt-1 text-slate-500"><span className="font-medium text-slate-600">Typical cost:</span> {c.complexity}</p>
            <p className="mt-1 text-slate-500"><span className="font-medium text-slate-600">Watch out:</span> {c.pitfall}</p>
          </div>
        ))}
      </div>
    </details>
  )
}
