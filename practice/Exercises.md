# Replay · debugging practice

This offline fixture deliberately contains bugs. Use Node.js and keep the existing tests. The expected starting result is one passing control and three failures. These exercises are separate from the dashboard checks in npm test.

## Day 7

You receive events from several tenants. An order can have multiple credits. IDs can repeat between tenants and orders. A producer may send the same event again. Compute the exact sum for a batch in integer units. Sketch a second test in which two legitimate events have equal amounts.

Predict the output before reading the implementation. Write a TypeScript signature for the operation.

## Day 26

Run `node --test practice/replay.test.mjs`. Identify the earliest incorrect assumption. Add an independent regression case and make the smallest fix that meets the contract. Rerun the tests, review a competing AI patch and explain one limitation that still matters in production.
