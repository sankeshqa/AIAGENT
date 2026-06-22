# Playwright API Test Suite — JSONPlaceholder

AI-assisted test suite built with Playwright and JavaScript, 
demonstrating prompt-driven test generation and AI-powered triage.

## What this tests
- GET /posts — list shape, length, and schema validation
- GET /posts/:id — single resource retrieval and field types
- GET /posts/999 — 404 handling for non-existent resources
- POST /posts — payload submission and response contract
- GET /posts/1/comments — nested resource and field-level validation

## How it was built
1. Wrote a scoped prompt specifying endpoint, assertions, and output format
2. Generated the test file using Claude (claude.ai)
3. Ran the suite, intentionally introduced failures to verify test integrity
4. Used structured AI triage prompts to diagnose and fix each failure
5. Confirmed all 5 tests passing with Playwright HTML report

## What I learned that most people skip
Tests that only check `body[0]` give false confidence.
This suite uses a loop to assert the contract holds for every item in 
the response — not just the first one.

## Run it yourself
npm install
npx playwright install
npx playwright test --reporter=list