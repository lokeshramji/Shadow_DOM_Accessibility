# Q3 — Shadow DOM Pathfinding & Accessibility

Demonstrates nested open Shadow DOM, semantic accessibility targeting, and an
LLM prompt architecture that forbids IDs, CSS classes, absolute XPath and
arbitrary text matching.

Run:
pip install -r requirements.txt
playwright install chromium
pytest -s tests/test_shadow_dom.py
