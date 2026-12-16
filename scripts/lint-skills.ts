import process from 'node:process'

import { access, readdir, readFile } from 'node:fs/promises'
import { dirname, join, relative, resolve, sep } from 'node:path'

import { parse } from 'yaml'

import { groups, sources } from '../meta.ts'
import { readFrontmatter, root } from './catalog.ts'

const maxSkillLines = 200
const maxDescriptionLength = 500
const harnessLockIn = /\b(?:Cursor|Grok|Bugbot)\b/u

const skillsDir = join(root, 'skills')
const workflow = groups.find(group => group.name === 'workflow')?.skills ?? []
const standalone = new Set(groups.filter(group => group.name !== 'workflow').flatMap(group => group.skills))
const groupOf = new Map(groups.flatMap(group => group.skills.map(skill => [skill, group.name] as const)))
const known = new Set([...groupOf.keys(), ...sources.flatMap(source => source.skills)])
const errors: string[] = []

/** Lines of prose, without code blocks, inline code, or `<placeholder>` text. */
const prose = (markdown: string): string[] => {
  let fenced = false
  return markdown.split('\n').filter((line) => {
    if (line.trimStart().startsWith('```'))
      fenced = !fenced
    return !fenced && !line.trimStart().startsWith('```')
  }).map(line => line.replaceAll(/`[^`]*`/gu, '').replaceAll(/<[^<>]+>/gu, ''))
}

for (const entry of await readdir(skillsDir, { withFileTypes: true })) {
  if (!entry.isDirectory())
    continue
  const skillFile = join(skillsDir, entry.name, 'SKILL.md')
  const text = await readFile(skillFile, 'utf8')
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/u.exec(text)?.[1] ?? ''
  if (/^disable-model-invocation:\s*true/mu.test(frontmatter))
    errors.push(`${entry.name}: agents must be able to invoke it, so drop disable-model-invocation`)
  const { description, name } = readFrontmatter(text)
  if (name !== entry.name)
    errors.push(`${entry.name}: the frontmatter name is ${name}, but must match the directory`)
  if (!/\bUse\b/u.test(description))
    errors.push(`${entry.name}: the description must say when to use the skill`)
  if (description.length > maxDescriptionLength)
    errors.push(`${entry.name}: the description has ${description.length} characters, over ${maxDescriptionLength}`)
  const openai: unknown = parse(await readFile(join(skillsDir, entry.name, 'agents', 'openai.yaml'), 'utf8').catch(() => '') || '{}')
  const policy = openai != null && typeof openai === 'object' && 'policy' in openai ? openai.policy : undefined
  if (policy == null || typeof policy !== 'object' || !('allow_implicit_invocation' in policy) || policy.allow_implicit_invocation !== true)
    errors.push(`${entry.name}: agents/openai.yaml must set policy.allow_implicit_invocation: true`)
  const lines = text.trimEnd().split('\n').length
  if (lines > maxSkillLines)
    errors.push(`${entry.name}: SKILL.md has ${lines} lines, over ${maxSkillLines}; move detail to references/`)

  const skillDir = join(skillsDir, entry.name)
  const files = await readdir(skillDir, { recursive: true })
  const docs = files.filter(name => name.endsWith('.md') && !name.endsWith('CREDITS.md'))
  const used = new Set<string>()
  for (const file of docs) {
    const body = await readFile(join(skillDir, file), 'utf8')
    const path = join(skillDir, file)
    for (const [, target] of body.matchAll(/\]\(([^)\s]+)\)/gu)) {
      if (/^(?:[a-z][a-z\d+.-]*:|#)/iu.test(target))
        continue
      const linked = resolve(dirname(path), target.split('#')[0])
      used.add(linked)
      if (!await access(linked).then(() => true, () => false))
        errors.push(`${entry.name}/${file}: broken link to ${target}`)
      const other = relative(skillsDir, linked).split(sep)[0]
      if (other !== entry.name && groupOf.get(other) !== groupOf.get(entry.name))
        errors.push(`${entry.name}/${file}: links into ${other}, which another plugin group installs; name it as "the ${other} skill" instead`)
    }
    for (const mention of body.matchAll(/references\/[\w./-]+\.md/gu))
      used.add(join(skillDir, mention[0]))
    for (const [, other] of body.matchAll(/\bthe (kwaa-[a-z\d-]+) skill\b/gu)) {
      if (!known.has(other))
        errors.push(`${entry.name}/${file}: mentions the ${other} skill, which this pack does not have`)
    }
    for (const line of prose(body)) {
      if (/;(?:\s|$)/u.test(line) || /[\u2013\u2014]/u.test(line))
        errors.push(`${entry.name}/${file}: use two sentences instead of a semicolon or long dash: ${line.trim().slice(0, 80)}`)
    }
    if (harnessLockIn.test(body))
      errors.push(`${entry.name}/${file}: names a vendor-locked harness; keep skills harness-neutral`)
    if (standalone.has(entry.name)) {
      for (const name of workflow.filter(name => body.includes(name)))
        errors.push(`${entry.name}/${file}: a standalone skill must not depend on the workflow skill ${name}`)
    }
  }
  for (const file of docs.filter(name => name.startsWith(`references${sep}`))) {
    if (!used.has(join(skillDir, file)))
      errors.push(`${entry.name}/${file}: nothing links to this reference, so agents never read it`)
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'))
  process.exit(1)
}
