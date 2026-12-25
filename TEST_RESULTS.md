# Test results — mung-bd (factory run #744, 2026-12-25)

## Unit tests — `node tests/run-tests.js`

49/49 passed. Hand-verified anchors:

- Nutrition (USDA FDC 174256): 100 g → 347 kcal, 23.9 g protein, 16.3 g
  fibre; 200 g → 694 kcal / 47.8 g protein; invalid grams rejected.
- Planner: 1 acre BARI Mung-6 sown 2026-03-20 → seed 8–10 kg, yield
  728–809 kg, BBS national 444 kg, maturity 2026-05-14 → 2026-05-19,
  best-window flag true.
- Planner: 10 bigha BARI Mung-7 sown 2026-08-20 → seed 26.4–33 kg,
  yield 2,671–2,938 kg, national 1,465 kg, kharif-II flag true.
- Seasons, log validation (future date rejected), quiz scoring,
  Bengali digits/formatting.

## Smoke tests — `node tests/smoke.mjs`

46/46 passed (23 checks × 1280 px and 390 px, headless Chromium, file://):
title, 5 tabs, Bangla visible, no-average warning, 8 fact cards, no
horizontal overflow, nutrition calc + invalid input, 8 varieties +
traditional filter (2), planner seed/yield/maturity/best-window, log
empty state + add persisted + invalid rejected, quiz 24 options + scored,
Bangla toggle, zero network requests, zero page errors.

## Repairs

None needed — first run green in both suites.
