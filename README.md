# Explain Repo

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

My agent skill for understanding an unfamiliar repository the way a senior teammate explains it, not generic folder summaries.

Dropping into a new codebase is hard. Most AI explanations either dump a shallow `tree` listing with guesses, or read half the repo into context and lose the thread. `explain-repo` replaces guesswork with a disciplined, read-only exploration loop: establish scope, match depth to repository size, trace real execution from registered triggers across files, and verify every claim against inspected source.

It is small, stack-agnostic, easy to adapt, and works with **Antigravity**, **Claude Code**, **Codex**, **Gemini CLI**, **GitHub Copilot**, and any agent compatible with [skills.sh](https://skills.sh).

---

## Installation (30-second setup)

A plugin updates itself. [skills.sh](https://skills.sh) copies editable files into your agent directory, and you update them by hand. Pick **one** method per agent so you do not load the skill twice.

### 1. Get the skill

<details>
<summary><strong>Any agent, or editable files via skills.sh</strong> (Recommended for Antigravity, Cursor, Windsurf, OpenCode)</summary>

Install globally or per-project:

```bash
npx skills@latest add vnky95/explain-repo
```

Or target a specific agent directly:

```bash
npx skills@latest add vnky95/explain-repo -a antigravity     # global: add -g
```

To update later:

```bash
npx skills@latest update explain-repo
```

To pin the skill to an exact commit, pass the full commit SHA:

```bash
npx skills@latest add https://github.com/vnky95/explain-repo/tree/<full-sha>/skills/explain-repo --copy
```

</details>

<details>
<summary><strong>Claude Code</strong> (Plugin Marketplace)</summary>

```bash
claude plugin marketplace add vnky95/explain-repo
claude plugin install explain-repo@vnky95
```

</details>

<details>
<summary><strong>Codex</strong> (Plugin Marketplace)</summary>

```bash
codex plugin marketplace add vnky95/explain-repo
codex plugin add explain-repo@vnky95
```

Updates automatically at startup.

</details>

<details>
<summary><strong>GitHub Copilot</strong> (CLI and VS Code)</summary>

```bash
copilot plugin marketplace add vnky95/explain-repo
copilot plugin install explain-repo@vnky95
```

In VS Code, run **Chat: Install Plugin From Source** and enter `https://github.com/vnky95/explain-repo`.

</details>

<details>
<summary><strong>Gemini CLI</strong> (manual updates)</summary>

```bash
gemini skills install https://github.com/vnky95/explain-repo.git --path skills
```

Re-run the command to update.

</details>

### 2. Point it at any repository

Open any unfamiliar repo and invoke `/explain-repo`, or ask naturally:

> "Explain this repo and trace how the files connect."

### 3. Bam, you're oriented.

---

## Why This Skill Exists

I built `explain-repo` to fix three common failure modes when asking coding agents to explain an unfamiliar codebase.

### #1: File Trees Don't Give You a Mental Model

> "The best modules are deep. They allow a lot of functionality to be accessed through a simple interface."
>
> John Ousterhout, *A Philosophy Of Software Design*

**The Problem**: Asking an agent to "explain this repo" usually produces a directory listing with one-word guesses next to folder names. You still do not know where execution starts, what the organizing idea is, or which two files you should read first.

**The Fix**: [`SKILL.md`](./skills/explain-repo/SKILL.md) forces the agent to lead with the organizing mental model, identify runnable units and boundaries before expanding, and finish with a concrete reading order for your first 15 minutes.

### #2: Summaries Hallucinate How Files Connect

**The Problem**: Agents often infer call paths from file names and README prose instead of checking the actual wiring. A README says requests hit `controller.ts`, while the real router points somewhere else or wraps everything in middleware.

**The Fix**: Phase 3 of [`SKILL.md`](./skills/explain-repo/SKILL.md) requires tracing real execution from the installed or registered trigger (route registration, CLI dispatch, UI bootstrap, exported facade, queue consumer) across imports, DI, and state handoffs. Every hop cites an inspected file, symbol, and line location, and distinguishes behavior read from source from behavior observed in a run.

### #3: Large Repos Blow Up Context (and Small Repos Get Over-Abstracted)

**The Problem**: Reading every file sequentially fails past ~50 files, while treating a 15-file CLI like a microservices platform hides the details you actually need.

**The Fix**: Phase 2 scales investigation depth to repository size:

- **Small (< ~30 source files)**: Reads meaningful source directly and builds a file-by-file role table.
- **Medium (~30 to 120 source files)**: Maps packages and traces imports, callers, and shared infrastructure along 2 to 4 core flows.
- **Large or multi-package**: Maps runnable units from the root first, delegates bounded read-only subsystem scopes to subagents (when available), and verifies integration seams before synthesizing.

> [!TIP]
> `explain-repo` is **read-only by default**. It does not run project code or write files into your repo unless you explicitly ask it to verify at runtime or save a walkthrough (`ARCHITECTURE.md` or `ONBOARDING.md`).

---

## How to Use

Once installed, trigger it with `/explain-repo` or natural prompts. The skill routes automatically into one of three modes:

### 1. Full Tour (Default)

Use when joining a new codebase or inspecting a repo end-to-end:

> "Use `/explain-repo` to give me a full architecture and file-flow walkthrough."

Produces the 7-part senior-dev tour defined in [`output-template.md`](./skills/explain-repo/references/output-template.md):

1. **TL;DR and mental model** (purpose, stack, organizing idea, where to start)
2. **Annotated repo map** (clean ASCII tree + file-by-file role table for small repos)
3. **Architecture and module boundaries** (Mermaid flowchart + ownership rules)
4. **End-to-end file-to-file flows** (2 to 4 core runtime/data paths with Mermaid sequence/flow diagrams and step-by-step traces)
5. **Key abstractions, state, and configuration** (domain types, persistence, external contracts, env/config loading)
6. **Gotchas, invariants, and dev workflow** (couplings that must move together, verified commands, CI/deploy summary)
7. **Suggested reading order and next steps** (up to 5 real files in order, plus explicit coverage gaps)

### 2. Focused Deep-Dive

Use when you only care about one subsystem, feature, or lifecycle:

> "Trace how authentication flows across files in this repo."
>
> "Explain `packages/worker` and how it hands off to storage."

Produces a scoped map, a file-role table for participating files, a complete trace from trigger to outcome, local invariants, and a short reading order.

### 3. Quick Brief

Use when you want a 60-second orientation before diving in yourself:

> "Give me a quick TL;DR of this repo."

Produces a concise mental model, a compact top-level tree, one primary flow diagram, and up to three first-reading entry points.

### Saving a Walkthrough to Disk

By default, the walkthrough is delivered in chat. To persist it in the repository, ask directly:

> "Run `/explain-repo` and save the result to `ARCHITECTURE.md`."

---

## How It Works Under the Hood

`explain-repo` runs a four-phase top-down workflow:

1. **Establish scope and entry points**: Inventories tracked files (`git ls-files` when available, filtering generated/vendored/cache directories), cross-checks README claims against live manifests and registrations, and selects priority flows using [`archetypes.md`](./skills/explain-repo/references/archetypes.md) (Backend API, Frontend app, Monorepo, CLI, Library/SDK, Data/ML pipeline, Infrastructure).
2. **Match depth to scale**: Chooses direct file-by-file coverage, flow-scoped tracing, or bounded subsystem delegation.
3. **Trace real execution and data**: Follows live registrations, re-exports, middleware, DI, configuration, persistence, and error paths, recording symbols and locations at every handoff.
4. **Write and verify**: Formats with [`output-template.md`](./skills/explain-repo/references/output-template.md), checks that diagram arrows agree with prose traces, exposes coverage gaps honestly, and keeps secrets out of the output.

---

## Reference

Skills split on one axis: who can invoke them. `explain-repo` is **model-invoked** (reachable both when you type `/explain-repo` and automatically when your prompt asks to explain a repo, map architecture, or trace a feature across files).

- **[explain-repo](./skills/explain-repo/SKILL.md)** *(Model-invoked and user-invocable)*: Core 4-phase workflow, sizing rules, and verification gates.
- **[archetypes.md](./skills/explain-repo/references/archetypes.md)**: Detection signals and highest-value traces across 7 repository archetypes.
- **[output-template.md](./skills/explain-repo/references/output-template.md)**: Exact section blueprints for Full Tour, Focused Deep-Dive, and Quick Brief, plus Mermaid and source-link conventions.
- **[openai.yaml](./skills/explain-repo/agents/openai.yaml)**: Codex UI metadata and implicit-invocation policy.

### Repository Layout

```text
explain-repo/
├── .claude-plugin/
│   ├── marketplace.json          # Plugin marketplace descriptor
│   └── plugin.json               # Plugin manifest pointing to ./skills/explain-repo
├── .github/workflows/
│   └── check.yml                 # CI validation for frontmatter, references, and versions
├── scripts/
│   └── check-frontmatter.mjs     # Zero-dependency validator for SKILL.md and manifests
├── skills/explain-repo/
│   ├── SKILL.md                  # Core skill instructions
│   ├── agents/openai.yaml        # Codex display & invocation metadata
│   └── references/
│       ├── archetypes.md         # Archetype detection & priority flow guide
│       └── output-template.md    # Output templates, Mermaid & link rules
├── CONTRIBUTING.md
├── LICENSE
├── README.md
└── package.json
```

---

## Contributing

Contributions are welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md) for layout conventions and validation (`npm run check-frontmatter`).
