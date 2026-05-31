# Product Hunt Test Strategy

## Objective

As the sole QA engineer responsible for Product Hunt, my objective is to ensure the platform remains reliable, secure, performant, and usable while enabling engineering teams to release changes confidently.

The strategy prioritizes business-critical functionality, API reliability, and fast feedback through automation.

---

## Risk Assessment

| Area                           | Risk   | Reason                                        |
| ------------------------------ | ------ | --------------------------------------------- |
| Authentication & Authorization | High   | Protects user identity and platform integrity |
| Product Discovery & Search     | High   | Core user workflow                            |
| Product Detail Pages           | High   | Primary engagement surface                    |
| GraphQL API                    | High   | Powers all data retrieval                     |
| User Profiles                  | Medium | Important but lower transaction impact        |
| Comments & Discussions         | Medium | Community engagement functionality            |
| Navigation & Accessibility     | Medium | Impacts overall user experience               |
| Visual/UI Styling              | Low    | Lower business risk                           |

---

## Test Pyramid

### API Tests (70%)

The GraphQL API serves as the primary source of truth and offers the fastest feedback loop.

Coverage:

* Query validation
* Authentication validation
* Pagination behaviour
* Schema integrity
* Error handling
* Response consistency

### Integration Tests (20%)

Future coverage would validate interactions between UI components and backend services.

Examples:

* Search → GraphQL API integration
* Product details → API response mapping

### End-to-End Tests (10%)

E2E tests focus only on critical user journeys.

Coverage:

* Homepage loading
* Product discovery
* Search
* Navigation
* Product detail viewing
* Mobile responsiveness

---

## Security Focus Areas

Special attention is given to:

* GraphQL introspection exposure
* Authorization boundaries
* Information leakage
* Rate limiting behaviour
* Input validation
* API error responses

---

## Quality Gates

Every pull request should satisfy:

* API test suite passes
* E2E smoke suite passes
* No fixed waits
* Headless execution
* Deterministic results
* Failure artifacts available (screenshots/traces)

---

## Success Criteria

The platform should consistently deliver:

* Reliable API responses
* Stable critical user journeys
* Controlled security exposure
* Fast feedback to engineering teams
