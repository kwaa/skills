# Eval

A skill, `AGENTS.md`, or prompt change affects every later session. Test it before keeping it.

1. Before editing prose, try to encode the rule as a type, lint, test, or script. Keep prose only for judgment no tool can make. Write what remains with the writing skill.
2. Fix the variants, one or two real tasks, the deterministic checks, and the bar for keeping the change before running anything.
3. Run each variant on the same tasks and models in clean, separate directories. Run two or more trials per cell when results vary.
4. Keep candidates blind. The prompt reads like a normal request. No directory, file, or prompt mentions an eval, a test of the agent, or other candidates.
5. Grade with the deterministic checks first. For subjective quality, one judge from a different vendor scores all outputs under neutral labels, with the order swapped across two passes.
6. Read the transcripts to confirm which files each candidate actually opened. Do not trust self-reports.
7. Keep the change only when it clears the bar. Otherwise trim it or drop it.

Edit a skill in its own change, never inside feature work.
