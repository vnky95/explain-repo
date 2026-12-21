# Choose useful flows

Treat these signals as starting points. Confirm the active entry point in build metadata, exports, route tables, launch configuration, or assembly code. One repository can contain several archetypes.

| Archetype | Signals to check | Highest-value traces |
| --- | --- | --- |
| Backend API or service | HTTP or RPC registration, service bootstrap, middleware, database migrations, worker entry points | Boot and dependency wiring. A representative request from registration through validation and persistence to the response. An auth, error, or asynchronous path if it uses a different boundary. |
| Frontend or web app | App bootstrap, router setup, file-based routes, rendering entry points, providers, build config | Bootstrap and routing. A page or user action through state and data fetching to render. Server, client, and hydration boundaries where they affect execution. |
| Full-stack repo or monorepo | Workspace manifests, runnable apps, package exports, build or task graph | Workspace topology and dependency direction. A cross-package flow through the client, API, shared contract, and storage. The local startup or build sequence if it constrains developers. |
| CLI | Executable metadata, argument parser, command registry, main function | Invocation and dispatch. A core command from input through processing and output or exit status. Configuration and plugin resolution where present. |
| Library or SDK | Package exports, public facade, type declarations, adapters, consumer tests | Public entry point to implementation. Data transformation or outbound API call. Extension or adapter selection and its contract. |
| Data or ML pipeline | Pipeline definitions, orchestration, task registration, schema, configuration and artifact tracking | Scheduled or manual trigger through ingest, validation, transform, training or inference, and sink as applicable. Configuration, retry or caching boundaries, and artifact ownership where observable. |
| Build, infrastructure, or automation | Workflow definitions, infrastructure modules, task targets, deployment descriptors | External trigger through job or plan construction, dependencies, and resulting artifacts or changes. Environment selection and handoffs between workflows. |

Choose flows that teach different boundaries. In a monorepo, give at least one end-to-end path across runtime units where the inspected code supports it. For a framework with implicit routing or discovery, show the configuration or file convention that connects the files.
