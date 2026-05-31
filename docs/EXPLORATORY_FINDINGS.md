# Exploratory Testing Findings

## Scope

Exploratory testing was performed against publicly accessible Product Hunt web and GraphQL interfaces.

Testing focused on:

* Product discovery
* Search workflows
* Navigation
* GraphQL behaviour
* Error handling

---

# Finding 1

## Title

Search experience provides limited guidance for empty queries

### Severity

Medium

### Steps

1. Open Product Hunt.
2. Trigger search.
3. Submit with no meaningful search term.

### Expected

The application should provide clear guidance or recommended actions.

### Actual

Results and behaviour vary depending on the entry path used.

### Impact

Potential confusion for users unfamiliar with platform search behaviour.

### Recommendation

Provide consistent empty-state messaging.

---

# Finding 2

## Title

Loading feedback during search operations is minimal

### Severity

Low

### Steps

1. Trigger a search under slower network conditions.
2. Observe visual feedback.

### Expected

Users should receive clear indication that results are loading.

### Actual

Limited loading feedback is presented.

### Impact

May create perception of delayed responsiveness.

### Recommendation

Improve loading state visibility.

---

# Finding 3

## Title

Navigation behaviour differs between sections

### Severity

Low

### Expected

Navigation patterns should remain consistent throughout the platform.

### Actual

Some sections expose slightly different interaction models.

### Impact

Minor usability inconsistency.

### Recommendation

Standardise navigation patterns where practical.

---

## Summary

No critical functional issues were identified during exploratory testing.

Most observations relate to usability improvements and consistency enhancements rather than system defects.
