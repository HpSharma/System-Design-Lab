# Project acceptance guide

Begin only after the saved choice. The exercises are small local demonstrations. Production constraints belong in the architecture explanation. Pick names consistent with the agreed cases.

## High-level and low-level design · 13 hours

| Dates | Time | Evidence |
|---|---:|---|
| Jan 3–4 | 3 h | Scope, estimates, context and container views, two design decisions |
| Jan 5–6 | 2 h | Component and sequence diagrams, data constraints and TypeScript ports |
| Jan 7–8 | 2 h | Working API slice with tests and event normalization |
| Jan 9–10 | 4 h | Replay, recovery and one React screen for normal and failed outcomes |
| Jan 11–12 | 2 h | Load scenario, incident response, clean run and architecture defense |

**HLD artifact** — Save projects/HLD.md. Include three user actions, non-goals, quantitative assumptions with units, peak calculation, availability and freshness goals. Draw context, services, stores and external systems. Mark sensitive trust boundaries, arrows and data owners. Trace a complete request, a timeout and a delayed or replaced observation. Compare two plausible approaches with cost and failure consequences. Show how alerting and recovery work. Separate current local behavior from proposed production behavior.

**LLD artifact** — Save projects/LLD.md. Include a component or class diagram, TypeScript ports, exact value representation, state transition table and API examples. Specify identifiers, constraints, index order, transaction boundaries and error behavior. Trace two concurrent attempts, a retry with mismatched input and a crash after a successful effect. Label any guarantees that require infrastructure beyond the local adapter.

**Walking demo** — Create local request fixtures for your system. Start the Node service. Load one React view, show an accepted operation, reload, show a failure and recover from a repeated notification. Re-run tests and list actual commands, expected results, environment versions and known limitations in projects/Demo.md. A fixture proves the local adapter's behavior only. If using an in-memory store, demonstrate its reset behavior and explain a durable alternative.

**Defend it in five minutes** — Spend one minute on user need and scale, one on boundaries, one on an invariant and its test, one on an observed failure, and one on what you would change next. The reviewer should be able to point from a design guarantee to an observable result.
