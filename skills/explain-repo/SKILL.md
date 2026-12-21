---
name: explain-repo
description: Explain an unfamiliar repository for developer onboarding, map its architecture, or trace a feature across files using verified source references.
license: MIT
---

# Explain a repository

Give an experienced developer the tour a senior teammate would give. Explain the project's purpose, show where execution starts, and connect the code to the decisions a developer has to make when reading or changing it.

## Choose the mode

| Mode | Use when | Investigation scope |
| --- | --- | --- |
| Full Tour | The user asks for a repo walkthrough, architecture overview, or invokes the skill without a narrower request | Map the repo and trace two to four distinct core flows, or all core flows when fewer exist. |
| Focused Deep-Dive | The user names a module, feature, use case, or lifecycle | Follow the named flow across its actual boundaries. Inspect neighboring code where it explains a dependency or invariant. |
| Quick Brief | The user asks for a quick overview or TL;DR | Inspect the main runtime unit and verify its most representative path. |

Inspect the repository read-only by default. Run project code only when the user requests runtime verification. Deliver in chat by default. Write a walkthrough to the user-selected location when requested, using `ARCHITECTURE.md` or `ONBOARDING.md` as appropriate when the name is unspecified.

## 1. Establish scope and identify entry points

1. Resolve the user's target path or use the active workspace. Find the repository root and honor any narrower scope. When the user supplies a snapshot, treat it as the available evidence and describe coverage accordingly. Ask for a target only when the request and available files leave it unresolved.
2. Inventory tracked paths with `git ls-files` when Git and a shell are available. Account for relevant untracked working files when the active checkout differs from that inventory. Otherwise, use the host's file listing, search tool, or supplied file inventory. Filter generated output, vendored code, caches, and dependency directories even if they appear in the inventory. Inspect manifests and lockfiles selectively when they answer an architecture or tooling question.
3. Read orientation docs, applicable repository instructions, manifests, workspace declarations, and likely entry points. Cross-check README claims against live registration and configuration. For a new stack or a hybrid repository, use [the archetype guide](references/archetypes.md) to select candidate entry points and flows.
4. Estimate authored source and package counts. Identify runnable units, shared packages, and likely boundaries before expanding the exploration.

**Done when** the scope, approximate scale, and entry points to verify are recorded. Account for ambiguous or missing entry points explicitly.

## 2. Match investigation depth to scale

- **Small, roughly under 30 source files.** Read the meaningful source and check supporting files that define behavior. Track the role and relationships of each meaningful file for the file table.
- **Medium, roughly 30–120 source files.** Map packages and follow imports, callers, and registrations around the selected flows. Inspect shared infrastructure where a traced path crosses it.
- **Large or multi-package.** Map runnable units and shared contracts from the root first. When subagents are available and authorized, delegate bounded read-only scopes by major subsystem. Ask for purpose, entry points, an internal trace, cross-package dependencies, file and symbol evidence, and coverage gaps. Verify the integration points yourself before synthesizing. Otherwise, work subsystem by subsystem in bounded passes and prioritize the ones that participate in the selected flows.
- **Focused scope.** Apply sizing to the scoped folder or flow. Use a file-role table for a manageable folder, or map a broad folder by subsystem and list the files participating in the trace.

Adjust depth by mode. A Quick Brief needs evidence for its compact map and primary path. A Full Tour of a small repo needs enough evidence to explain each meaningful file.

**Done when** every in-scope runtime unit has a known role or an explicit coverage gap, with start points for the selected traces.

## 3. Trace real execution and data

1. Start from the installed or registered trigger, such as a CLI dispatch, route declaration, UI bootstrap, exported method, queue subscription, or scheduled job. Check the setup that connects the trigger to the implementation.
2. Follow calls, state changes, and handoffs across files. Resolve redirects through re-exports, adapters, middleware, dependency injection, callbacks, or framework conventions using the actual registration, imports, and configuration. An import establishes a dependency, while a runtime handoff needs evidence of invocation or wiring.
3. Record each important hop with its path, line, symbol, and the change it makes to control, data, or state. Follow the path to its observable result or external boundary. Use relevant tests to clarify edge cases and contracts.
4. Trace configuration, auth, persistence, transactions, and error handling where they affect the selected paths. Verify cross-file invariants and any build or generation prerequisites against the implementation and manifests. Ground architectural rationale in docs or observed boundary behavior. Label interpretations of the design as such.

**Done when** every step in each selected path is supported by inspected evidence, or its unresolved boundary is identified. Distinguish behavior read from source from behavior observed in a run.

## 4. Write and verify the walkthrough

Load [the output template](references/output-template.md) for the selected mode. Lead with where to start reading and the organizing idea that makes the file map easier to remember.

Before delivering, verify the following:

- Every named file, symbol, command, and configuration key appears in inspected evidence. Cite the relevant locations near important claims. Include configuration names and behavior while keeping secret values out of the walkthrough.
- Diagram arrows match the dependency or runtime direction described in prose. Cross-file handoffs in the diagram and trace agree.
- The response makes material coverage gaps visible. Label inference where it adds value, and identify the evidence or running system needed to resolve uncertainty.
- The response fulfills the selected mode and gives the reader a concrete starting point.
