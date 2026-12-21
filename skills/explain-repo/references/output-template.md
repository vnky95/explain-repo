# Walkthrough formats

## Full Tour

Use these seven sections in order. Keep the map and boundaries concise so the file-to-file traces can carry the detail.

1. **TL;DR and mental model.** In three to five sentences, explain what the project does, its main stack and runtime shape, the organizing idea, and the best place to start.
2. **Annotated repo map.** Use an ASCII tree of meaningful directories and top-level files with short responsibility notes. For a small repo, include a compact file-by-file table covering responsibilities and important callers, dependencies, or registration sites. Group generated or repetitive files by purpose.
3. **Architecture and module boundaries.** Draw a Mermaid flowchart showing major modules and relevant external systems. Label arrows with the dependency or boundary they represent. Describe ownership of responsibilities and what crosses each boundary.
4. **End-to-end file-to-file flows.** For each selected flow, use a Mermaid sequence diagram or flowchart and a numbered trace. Each step names the precise symbol and location, explains its input and action, and identifies the next handoff or result. Include failure branches that clarify an invariant.
5. **Key abstractions, state, and configuration.** Explain the main domain types, state ownership, persistence and schema, external contracts, and configuration loading and validation where applicable. Show where cross-cutting behavior enters the path.
6. **Gotchas, invariants, and dev workflow.** Explain changes that must move together and why. Give essential local commands verified in manifests, CI, or maintained docs. Mark commands verified from source when they were only inspected. Summarize CI or deployment if present and relevant.
7. **Suggested reading order and next steps.** Give up to five real files in reading order and say what each teaches. Mention material coverage gaps if they have not already appeared near the affected claims. Offer a focused trace or saved walkthrough when helpful.

## Focused Deep-Dive

Open with the initiating trigger and the outcome. Include a scoped map and a file-role table for the relevant folder or participating files. Trace the requested flow end to end with a diagram when it clarifies interactions. Include entry points, cross-boundary dependencies, local invariants, failure behavior, and a short reading order. Identify which neighboring systems were verified only at their interface.

## Quick Brief

State the project's purpose and mental model in a few sentences. Include a compact top-level tree, one diagram of the primary flow, and up to three linked entry-point or first-reading files with one sentence on each.

## Diagrams and source links

- Use Mermaid where supported and a compact text diagram otherwise. Use short node IDs and quoted labels in flowcharts, and aliases for file or module names in sequence diagrams. Split a crowded graph at a meaningful boundary.
- In chat, use the active client's supported file-link notation. Codex accepts links like `[cli.py](/absolute/path/cli.py:24)`. Wrap the target in angle brackets if it contains spaces. When link syntax is unknown or only a snapshot is available, cite the repository-relative path and starting line as text.
- In exported Markdown, use repository-relative links that resolve from the output file. Add line numbers in the prose when the renderer does not support anchors on source links. Use committed revision permalinks when the user needs stable line anchors and the cited revision is available remotely.
- When several files share a basename, make their package or directory clear in the link label. Anchor claims to the inspected implementation or registration site where possible.
