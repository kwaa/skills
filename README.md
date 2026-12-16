# @kwaa/skills

kwaa's [Agent Skills](https://agentskills.io).

- **Workflow** skills call the others, so install them together.
- **Engineering** and **Languages** skills work on their own.
- `kwaa-*` skills follow kwaa's own conventions.

## Install

With the [skills CLI](https://github.com/vercel-labs/skills), pick skills:

```bash
pnpx skills add kwaa/skills
```

Or install everything and keep it updated with the package:

```bash
pnpm add -D skills @kwaa/skills
pnpm pkg set scripts.prepare="skills sync -y"
pnpm exec skills sync -y
```

## Skills

<!-- skills:start -->

### Workflow

| Skill | Description |
| --- | --- |
| [kwaa-orchestrate](./skills/kwaa-orchestrate/SKILL.md) | Lead a non-trivial engineering task as the main agent. |
| [kwaa-verify](./skills/kwaa-verify/SKILL.md) | Decide whether a change may land. |
| [kwaa-tickets](./skills/kwaa-tickets/SKILL.md) | Track work as local Markdown under .scratch/, as specs, tickets with blocking edges and owned paths, and maps for work bigger than one session. |
| [kwaa-outcome-loop](./skills/kwaa-outcome-loop/SKILL.md) | Run an evergreen improvement loop toward one measurable outcome across many runs. |

### Engineering

| Skill | Description |
| --- | --- |
| [testing](./skills/testing/SKILL.md) | Build tight feedback loops and tests worth keeping. |
| [design](./skills/design/SKILL.md) | Shape modules, interfaces, and the project's domain language before and after code. |
| [formal](./skills/formal/SKILL.md) | Prove that a property holds in every case in scope, not only the cases tests reach, with a model checker, a code verifier, a hardware formal tool, or a proof. |
| [research](./skills/research/SKILL.md) | Investigate a question against primary sources and save the findings as a cited Markdown file. |
| [writing](./skills/writing/SKILL.md) | Write and edit prose that a tired reader understands on the first read, without AI tells. |
| [kwaa-create-pr](./skills/kwaa-create-pr/SKILL.md) | Open a reviewable pull request with a Conventional Commits title, an evidence-based body, and before and after captures for visible changes, then drive it to mergeable. |

### Languages

| Skill | Description |
| --- | --- |
| [kwaa-typescript](./skills/kwaa-typescript/SKILL.md) | kwaa's TypeScript rules for code and project setup. |
| [kwaa-rust](./skills/kwaa-rust/SKILL.md) | kwaa's Rust rules for code and project setup. |

### Design

| Skill | Description |
| --- | --- |
| [frontend-design](https://github.com/anthropics/skills/blob/HEAD/skills/frontend-design/SKILL.md), from [anthropics/skills](https://github.com/anthropics/skills) | Guidance for distinctive, intentional visual design when building new UI or reshaping an existing one. |

### Browser

| Skill | Description |
| --- | --- |
| [agent-browser](https://github.com/vercel-labs/agent-browser/blob/HEAD/skills/agent-browser/SKILL.md), from [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser) | Browser automation CLI for AI agents. |

<!-- skills:end -->

## License

[MIT](./LICENSE.md)
