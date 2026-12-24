# Interview room · facilitator guide

Use a different scenario from the teaching example. Reveal only the opening prompt. Ask one follow-up after the candidate states assumptions. Save the prompt, evidence, hints and decision. The timeboxes and threshold below are practice choices. They are not employer cutoffs. [Interview evidence](Interview-evidence.md) distinguishes the published formats.

## Case bank for days 25–30

| Day | Prompt seed | Later change or probe |
|---|---|---|
| 25 design | Given an asynchronous reservation store, implement a TypeScript command that tolerates a retried client request. | A second process submits the same ID with a different amount. Show one interleaving and your error contract. |
| 26 design | Debug the replay fixture or an equivalent unfamiliar patch. | Two events come from one order and a late correction replaces one. Which evidence stays in the audit trail? |
| 27 design | Design a merchant payout status service receiving 600 observations per second at peak with a tenfold read load. State these as invented inputs. | One upstream stalls for 20 minutes. Require recovery and per-merchant isolation. |
| 28 design | Design an API and worker for cross-provider balance notifications. Then run an ownership interview. | One large merchant causes most load. Ask about an actual incident the candidate owned and what changed after it. |
| 29 design | Given a clock, repository and event reader, model a pending payment reconciler and implement one method. | A delayed observation arrives after a newer one. Ask for a deterministic regression test. |
| 30 | Retest the weakest unassisted skill from this course on an unseen domain. | Change at least one input and one failure condition. Keep prior errors visible in the history. |

A 60-minute HLD round can spend 5 minutes on users and scope, 5 on scale, 10 on APIs and data, 15 on flow, 15 on failure and deep dives, 5 on tradeoffs and 5 on debrief. For a 40-minute coding exercise reserve 5 for clarification, 20 for implementation, 10 for tests and 5 for explanation. A clock is a pacing tool.

## Readiness scorecard

Use the 0–3 scale from AGENTS.md. Mark missing evidence U. Score the latest independent demonstration of each criterion, preserving the original score and relevant follow-up. A hint or a tutor-written solution earns at most 1 until a fresh transfer exercise is completed. A professional story must be true.

| Criterion | System design evidence |
| --- | --- |
| 1. Correctness and safety | Separates request acceptance and durable effects. Handles duplicates. |
| 2. Implementation | A tested TypeScript component with clear errors and deterministic replay. |
| 3. Design | A full HLD with sizing, recovery and a specific LLD race explained. |
| 4. Domain | Recovers conflicting state and communicates uncertainty to users. |
| 5. Verification | Debugs an unfamiliar repository and challenges an incorrect patch with evidence. |
| 6. Communication | Explains a real production decision, ownership and a lesson. |

Record a row per criterion in notes/rounds/readiness.md with date, prompt, score, observed evidence, help received, highest-risk gap and next retest. Summarize it on day 30.

- **Ready for practice-target interviews** requires a timed mock in this course, completed relevant demo, every criterion at least 2 independently, and no unresolved critical money, access or correctness issue. Match the experience level separately for every job.
- **Targeted repair** means a real attempt exposed a gap. Name the missing behavior, provide a 25-minute drill and retest with new data. A strong score elsewhere cannot offset a critical failure.
- **Insufficient evidence** applies if a mock, artifact or dimension is unassessed. State what to collect next. Do not assign a score for time spent.

Finish with two demonstrated strengths, the top unresolved gap, a truthful pitch, a suitable role description and a 14-day follow-up. Allocate days 1–4 to the weakest concept, 5–8 to project evidence, 9–11 to a fresh round and 12–14 to retesting and role screening. Keep any missing production tenure visible.

## Behavioral probes

Ask for a time the learner handled a risky release, disagreed about architecture, recovered from an incident, changed a decision after evidence or rejected a flawed AI proposal. Ask one question at a time. Probe individual contribution, rejected options, customer impact and a verifiable outcome. Never invent numbers or pressure the learner to identify a client.
