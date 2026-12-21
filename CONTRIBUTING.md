# Contributing

Thanks for helping improve `explain-repo`!

## Repository Layout

- `skills/explain-repo/SKILL.md`: Main skill workflow, sizing rules, and verification gates.
- `skills/explain-repo/references/archetypes.md`: Repo-archetype detection signals and priority flows.
- `skills/explain-repo/references/output-template.md`: Walkthrough formats, Mermaid rules, and source-link conventions.
- `skills/explain-repo/agents/openai.yaml`: Codex UI metadata.
- `.claude-plugin/`: Plugin and marketplace manifests.

## Guidelines

- Keep `SKILL.md` focused on the core procedure and place archetype heuristics or formatting details inside `references/`.
- Keep claims evidence-backed: the skill must cite inspected files and label any inference clearly.
- Run `npm run check-frontmatter` before opening a pull request.
