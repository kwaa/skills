export interface Group {
  description: string
  name: string
  skills: string[]
}

export interface Source {
  category: string
  skills: string[]
  source: string
}

export const groups: Group[] = [
  {
    description: 'kwaa\'s agent workflow: an orchestrator that delegates to cheaper models, verifies with evidence, tracks work in local Markdown, and runs outcome loops. Uses the other groups.',
    name: 'workflow',
    skills: ['kwaa-orchestrate', 'kwaa-verify', 'kwaa-tickets', 'kwaa-outcome-loop'],
  },
  {
    description: 'Engineering methods and writing that work on their own, in any project.',
    name: 'engineering',
    skills: ['testing', 'design', 'formal', 'research', 'writing', 'kwaa-create-pr'],
  },
  {
    description: 'Rules for one programming language each.',
    name: 'languages',
    skills: ['kwaa-typescript', 'kwaa-rust'],
  },
]

export const sources: Source[] = [
  {
    category: 'Design',
    skills: ['frontend-design'],
    source: 'anthropics/skills',
  },
  {
    category: 'Browser',
    skills: ['agent-browser'],
    source: 'vercel-labs/agent-browser',
  },
]
