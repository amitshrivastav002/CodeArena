import { Link } from 'react-router-dom'

interface Topic { id: string; title: string; summary: string; points: string[]; js: string; py: string; tag: string }

const topics: Topic[] = [
  {
    id: 'loops', title: 'Loops', tag: 'Loops',
    summary: 'A loop repeats a block of code. Use for when you know how many times, and while when you repeat until something changes.',
    points: ['Start, condition, step: the three parts of a for loop.', 'Break leaves the loop early; continue skips to the next round.', 'Watch out for off-by-one errors and loops that never end.'],
    js: 'let sum = 0\nfor (let i = 1; i <= 5; i++) {\n  sum += i\n}\nconsole.log(sum) // 15',
    py: 'total = 0\nfor i in range(1, 6):\n    total += i\nprint(total)  # 15',
  },
  {
    id: 'conditionals', title: 'Conditionals', tag: 'Conditionals',
    summary: 'Conditionals choose which code runs, based on a true or false test.',
    points: ['if / else if / else are checked from top to bottom.', 'Combine tests with && (and), || (or) and ! (not).', 'Handle the edge cases first, such as empty input.'],
    js: 'const n = 7\nif (n % 2 === 0) console.log("even")\nelse console.log("odd")',
    py: 'n = 7\nif n % 2 == 0:\n    print("even")\nelse:\n    print("odd")',
  },
  {
    id: 'arrays', title: 'Arrays', tag: 'Arrays',
    summary: 'An array stores items in order. Any item is found by its index in O(1) time.',
    points: ['Indexes start at 0; the last item is at length - 1.', 'One pass with a running value solves many problems in O(n).', 'Inserting or removing in the middle shifts items, which costs O(n).'],
    js: 'const a = [3, 1, 4]\nlet max = a[0]\nfor (const x of a) if (x > max) max = x\nconsole.log(max) // 4',
    py: 'a = [3, 1, 4]\nbest = a[0]\nfor x in a:\n    best = max(best, x)\nprint(best)  # 4',
  },
  {
    id: 'strings', title: 'Strings', tag: 'Strings',
    summary: 'A string is a sequence of characters. Treat it like an array of characters.',
    points: ['Strings are usually immutable, so changes create a new string.', 'Count characters with a map, and compare from both ends for palindromes.', 'Check upper and lower case, spaces and empty strings.'],
    js: 'const s = "level"\nconst isPal = s === [...s].reverse().join("")\nconsole.log(isPal) // true',
    py: 's = "level"\nprint(s == s[::-1])  # True',
  },
  {
    id: 'recursion', title: 'Recursion', tag: 'Recursion',
    summary: 'A function calls itself on a smaller version of the problem, until it reaches a base case it can answer directly.',
    points: ['Always write the base case first, or the calls never stop.', 'Trust that the smaller call returns the right answer, then combine it.', 'Each call uses stack memory, so very deep recursion can overflow.'],
    js: 'function fact(n) {\n  if (n <= 1) return 1      // base case\n  return n * fact(n - 1)    // smaller problem\n}\nconsole.log(fact(5)) // 120',
    py: 'def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n - 1)\n\nprint(fact(5))  # 120',
  },
  {
    id: 'hash-map', title: 'Hash Maps', tag: 'Hash Map',
    summary: 'A hash map stores key-value pairs and finds a key in O(1) on average. It trades memory for speed.',
    points: ['Great for counting, grouping, and "have I seen this before?".', 'Keys must be unique; a new value replaces the old one.', 'Used in Two Sum to avoid a second loop.'],
    js: 'const count = new Map()\nfor (const c of "banana") count.set(c, (count.get(c) ?? 0) + 1)\nconsole.log(count.get("a")) // 3',
    py: 'from collections import Counter\nprint(Counter("banana")["a"])  # 3',
  },
  {
    id: 'two-pointers', title: 'Two Pointers', tag: 'Two Pointers',
    summary: 'Two indexes move through the data, usually from both ends, instead of using a nested loop.',
    points: ['Often needs sorted input.', 'Move the pointer that can still improve the answer.', 'Turns many O(n²) problems into O(n).'],
    js: 'const a = [1, 2, 3, 4, 5]\nlet l = 0, r = a.length - 1\nwhile (l < r) { [a[l], a[r]] = [a[r], a[l]]; l++; r-- }\nconsole.log(a) // [5,4,3,2,1]',
    py: 'a = [1, 2, 3, 4, 5]\nl, r = 0, len(a) - 1\nwhile l < r:\n    a[l], a[r] = a[r], a[l]\n    l += 1; r -= 1\nprint(a)  # [5,4,3,2,1]',
  },
  {
    id: 'sorting-searching', title: 'Sorting & Searching', tag: 'Searching',
    summary: 'Sorting puts data in order. Binary search then finds an item in a sorted list in O(log n) by halving the range.',
    points: ['Sorting costs O(n log n).', 'Binary search: compare with the middle, then keep the left or right half.', 'Be careful with the loop bounds, which are a common bug.'],
    js: 'const a = [1, 3, 5, 7, 9]\nlet lo = 0, hi = a.length - 1\nwhile (lo <= hi) {\n  const mid = (lo + hi) >> 1\n  if (a[mid] === 7) { console.log(mid); break } // 3\n  a[mid] < 7 ? (lo = mid + 1) : (hi = mid - 1)\n}',
    py: 'a = [1, 3, 5, 7, 9]\nlo, hi = 0, len(a) - 1\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    if a[mid] == 7:\n        print(mid)  # 3\n        break\n    if a[mid] < 7:\n        lo = mid + 1\n    else:\n        hi = mid - 1',
  },
  {
    id: 'stack-queue', title: 'Stack & Queue', tag: 'Stack',
    summary: 'A stack is last in, first out (a pile of plates). A queue is first in, first out (a line).',
    points: ['Stacks check matching brackets and undo steps.', 'Queues drive BFS and scheduling.', 'Both add and remove in O(1).'],
    js: 'const stack = []\nstack.push(1)\nstack.push(2)\nconsole.log(stack.pop()) // 2',
    py: 'stack = []\nstack.append(1)\nstack.append(2)\nprint(stack.pop())  # 2',
  },
  {
    id: 'trees', title: 'Trees', tag: 'Tree',
    summary: 'A tree is made of nodes, where each node has children. A binary tree allows at most two: left and right.',
    points: ['Most tree problems are solved by recursion: handle null, then combine the left and right answers.', 'DFS goes deep first (preorder, inorder, postorder); BFS goes level by level with a queue.', 'In a binary search tree, left values are smaller and right values are larger, so search is O(h).'],
    js: 'function height(node) {\n  if (!node) return 0  // base case\n  return 1 + Math.max(height(node.left), height(node.right))\n}\nconst tree = { left: { left: null, right: null }, right: null }\nconsole.log(height(tree)) // 2',
    py: 'def height(node):\n    if node is None:\n        return 0\n    return 1 + max(height(node.left), height(node.right))',
  },
  {
    id: 'dp', title: 'Dynamic Programming', tag: 'Dynamic Programming',
    summary: 'Break a problem into overlapping smaller problems and store each answer so it is computed only once.',
    points: ['Define the state, then the recurrence, then the base case.', 'Top-down uses memoization; bottom-up fills a table.', 'Turns exponential recursion into polynomial time.'],
    js: 'function fib(n, memo = {}) {\n  if (n < 2) return n\n  return memo[n] ??= fib(n - 1, memo) + fib(n - 2, memo)\n}\nconsole.log(fib(40)) // 102334155',
    py: 'from functools import lru_cache\n\n@lru_cache(None)\ndef fib(n):\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\n\nprint(fib(40))  # 102334155',
  },
]

const card = 'rounded-2xl border border-slate-200 bg-white p-6 shadow-sm'
const code = 'overflow-x-auto rounded-lg bg-slate-950 p-3 text-sm text-[#e8edff]'

export default function LearnPage() {
  return (
    <div className="animate-fade-up space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-[#e8edff]">Learn the concepts</h1>
        <p className="mt-2 max-w-2xl text-slate-600">Short explanations with code in JavaScript and Python. Read a topic, then practise it on real problems.</p>
      </header>
      <nav aria-label="Topics" className="flex flex-wrap gap-2">
        {topics.map((t) => (
          <a key={t.id} href={`#${t.id}`} className="rounded-full border border-cyan-400/40 px-3 py-1 text-sm text-cyan-300 transition hover:bg-cyan-400/10">{t.title}</a>
        ))}
      </nav>
      {topics.map((t) => (
        <section key={t.id} id={t.id} className={`${card} scroll-mt-6`} aria-labelledby={`${t.id}-h`}>
          <h2 id={`${t.id}-h`} className="text-xl font-semibold text-[#e8edff]">{t.title}</h2>
          <p className="mt-2 text-[#e8edff]">{t.summary}</p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600">{t.points.map((p) => <li key={p}>{p}</li>)}</ul>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <div><p className="mb-1 text-xs font-medium text-slate-500">JavaScript</p><pre className={code}>{t.js}</pre></div>
            <div><p className="mb-1 text-xs font-medium text-slate-500">Python</p><pre className={code}>{t.py}</pre></div>
          </div>
          <Link to={`/problems?q=${encodeURIComponent(t.tag)}`} className="mt-4 inline-block text-sm font-medium text-indigo-700 hover:underline">Practise {t.title} problems →</Link>
        </section>
      ))}
    </div>
  )
}
