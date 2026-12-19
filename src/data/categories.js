import {
  ArrowUpDown,
  GitBranch,
  Hash,
  Layers,
  Search,
  Share2,
} from 'lucide-react'

export const CATEGORIES = [
  {
    id: 'linear',
    title: 'Linear Structures',
    description: 'Contiguous arrays, pointer-linked chains, stacks, and queues.',
    icon: Layers,
    tone: 'cobalt',
  },
  {
    id: 'trees',
    title: 'Trees',
    description: 'Hierarchical nodes, balanced rotations, heaps, and prefix tries.',
    icon: GitBranch,
    tone: 'emerald',
  },
  {
    id: 'graphs',
    title: 'Graphs',
    description: 'Vertex networks, frontier traversals, shortest paths, and ordering.',
    icon: Share2,
    tone: 'cobalt',
  },
  {
    id: 'sorting',
    title: 'Sorting',
    description: 'Comparison passes, partitioning strategies, and divide-and-conquer.',
    icon: ArrowUpDown,
    tone: 'amber',
  },
  {
    id: 'searching',
    title: 'Searching',
    description: 'Sequential scans, halving intervals, and jump blocks.',
    icon: Search,
    tone: 'emerald',
  },
  {
    id: 'hashing',
    title: 'Hashing',
    description: 'Key-to-bucket mapping and collision resolution strategies.',
    icon: Hash,
    tone: 'rose',
  },
]
