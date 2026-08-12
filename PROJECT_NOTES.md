Assessment mapping:
- Nested Shadow DOM: q3-shell -> q3-panel -> section -> button.
- No IDs/classes used for target location.
- JavaScript recursively traverses open shadow roots using semantic properties.
- Accessibility prompt explicitly forbids IDs, absolute XPath, text matching,
  CSS tags/classes and requires semantic paths.

The included browser test demonstrates portable open-shadow behavior. A true
OS-level accessibility tree requires platform/browser accessibility APIs.
