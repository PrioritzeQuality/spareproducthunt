# Spare QA Assignment

## Overview

This repository contains a quality engineering assessment performed against Product Hunt.

The objective was to evaluate the platform from a quality, automation, and security perspective while demonstrating a risk-based testing approach.

---

## Repository Structure

```text
.github
docs

src
├── api
│   ├── clients
│   ├── models
│   └── queries
│
├── e2e
│   ├── fixtures
│   └── pages
│
└── config

tests
├── api
└── e2e
```

---

## Technology Stack

| Area           | Tool            |
| -------------- | --------------- |
| Runtime        | Bun             |
| Language       | TypeScript      |
| E2E Automation | Playwright      |
| API Automation | GraphQL + Fetch |
| CI/CD          | GitHub Actions  |

---

## Setup

### Install Dependencies

```bash
bun install
```

### Configure Environment

Create a .env file using:

```bash
cp .env.example .env
```

Populate:

```env
PH_TOKEN=<developer_token>
```

---

## Running Tests

### API Tests

```bash
bun run test:api
```

### E2E Tests

```bash
bun run test:e2e
```

### Full Suite

```bash
bun run test
```

---

## Test Coverage

### API

* Query validation
* Schema validation
* Authentication validation
* Error handling
* Pagination
* Performance baseline
* Response consistency

### E2E

* Homepage loading
* Product discovery
* Search functionality
* Product details
* Navigation
* Topics
* Mobile responsiveness
* Accessibility smoke validation

---

## Findings

Findings and observations are documented within:

* docs/TEST_STRATEGY.md
* docs/EXPLORATORY_FINDINGS.md
* docs/SECURITY_ASSESSMENT.md

---

## Design Decisions

### Why API-First?

The GraphQL API is the primary source of truth and provides faster, more deterministic feedback than UI automation.

### Why Limited E2E Coverage?

E2E tests focus only on business-critical workflows to minimise maintenance cost and execution time.

### Why Page Objects?

Page Objects provide maintainability, separation of concerns, and improved scalability as test coverage grows.

---

## CI/CD

GitHub Actions automatically executes:

* API tests
* Playwright tests
* Reporting artifacts

on every pull request and push.

---

## What I Would Do With More Time

1. Add visual regression testing.
2. Add Axe accessibility scanning.
3. Add GraphQL schema drift detection.
4. Add API contract validation.
5. Add reporting dashboards.
6. Add cross-browser execution matrix.
7. Add production monitoring quality gates.

---

## Conclusion

The solution focuses on risk-based testing, maintainability, security awareness, and CI-ready automation while prioritising the areas that provide the highest confidence for engineering teams.
