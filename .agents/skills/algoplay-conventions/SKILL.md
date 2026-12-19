---
name: algoplay-conventions
description: Project rules for AlgoPlay, a React DSA visualization app. Use for every task in this project: creating or editing pages, components, engine code or data files. Defines layers, folders, semantic colors and working style.
---
# AlgoPlay conventions
Stack: React + Vite (JavaScript), React Router, Tailwind, Framer Motion, SVG, Lucide icons. No backend until the backend prompt; use src/services/mockApi.js.
Layers (never mix): 1 UI (pages, components). 2 DSA engine (src/engine, pure functions, no React, returns steps[]). 3 Simulation (src/hooks/useSimulation.js). 4 Visualizers (src/visualizers, render ONE step only). 5 Analysis (code panel, step note, complexity card).
Reference design: design-reference/*.html and workspace-layout.png show layout and structure only. Never copy their colors or their hard-coded data; use the glass design skill.
Semantic colors: cobalt = active/visiting, amber = comparing, emerald = sorted/found, rose = swap/error/overflow/underflow/red nodes. Always add a non-color cue too (label, icon or outline).
Data rules: topics in src/data/topics.js; code in src/data/codeSnippets.js keyed topic > operation > language (Java first); complexity in src/data/complexities.js. Quiz and admin numbers come from mock data, never hard-coded in JSX.
Rules: no algorithm logic in components. Stepping backward never re-runs the algorithm. Tree nodes always carry a color field (Red-Black Tree comes last). Every page works on mobile and with the keyboard. Do not copy VisuAlgo code or assets.
Working style: the user is a beginner. After each task give (1) a 5-line plain explanation, (2) the most important file to read and why, (3) one small change to try, (4) what to test in the browser. Build only what was asked. Commit when done. At the end of every task, update STATE.md with what was done and what is next.
