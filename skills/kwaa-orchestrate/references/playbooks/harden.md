# Harden

Turn mistakes that keep coming back into checks, and cut agent docs that no longer change behavior.

## Encode repeated mistakes

1. Mine the history: reverts, fix-up commits, review findings, failed gates, and owner corrections. Group them into classes. A class qualifies at two occurrences.
2. For each class, pick the highest layer that makes the mistake impossible or loud: architecture, then types, then lint or a ratchet, then a test, then prose.
3. Prove the check works. Run it against the commit that had the old mistake, or reintroduce the mistake in a scratch branch, and watch it fail. A check that never failed proves nothing.
4. Ship each check as its own change, and delete the prose rule it replaces.

## Prune agent docs

1. List the always-loaded text, such as `AGENTS.md` and skill descriptions, and its size.
2. Delete each rule a script, type, or lint now enforces, and each rule that restates what the code or another doc already says.
3. For a rule you are unsure about, run the [eval](eval.md) playbook with and without it. Keep it only when removing it changes the outcome.

Reply with each class found, the check that now catches it, the proof that it fails on the old mistake, and the text removed.
