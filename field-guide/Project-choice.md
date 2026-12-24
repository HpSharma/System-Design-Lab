# Day 15 · Choose a system

After the first 14 days pass, ask the learner one question and wait.

> Which system would you like to design and demonstrate? We could build a reservation service with competing requests, an order tracker with retries, a payment status service, or another system you choose.

Clarify one user journey and load assumptions. Compare two architectures only after agreeing on requirements. Ask about the development setup, what should run locally, the use of TypeScript, Node.js and React and what counts as a convincing demo. Defer unconfirmed decisions. Adapt all later cases to this domain. A payment example can become an inventory update or seat reservation with the same concurrency issue.

Save the agreed system, scope, tools and demo in this project's tracker. Summarize in projects/brief.md. No external project is required. Treat the dashboard server as study tooling and build the learner's application under projects/ on a different port.

Use the 13 hours of build time for a scoped working flow plus HLD and LLD. Emphasize guarantees and verify one real failure path. Label mocked services and scale assumptions explicitly.
