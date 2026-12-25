# Mung BD — মুগ ডাল

Offline bilingual (EN/বাংলা) field guide and sowing planner for mungbean
(moog dal, *Vigna radiata*) in Bangladesh — the fast southern-coast pulse.

**Live site:** https://fahad3235.github.io/mung-bd/
**Repo:** https://github.com/fahad3235/mung-bd
**Factory run:** #744 (2026-12-25, 15:00 Asia/Dhaka slot)

## Problem

Mungbean is one of Bangladesh's quickest pulses (modern varieties mature in
55–67 days) and a southern-coast staple (Patuakhali, Barguna, Bhola lead
production), yet variety choice, sowing windows and yield expectations are
scattered across Banglapedia, BBS yearbooks, CSISA guides and journal
papers — and trial yields vs national averages are easily confused. This
app puts the verified facts, the variety table and a labelled sowing
planner in one offline page, in English and Bangla.

## Features

1. **Guide** — 8 source-labelled fact cards (sonamung vs green gram, two
   sowing seasons, southern heartland, APSIM best window, YMV/CLS diseases,
   kitchen uses, USDA nutrition) + nutrition scaler.
2. **Varieties** — 8 searchable profiles (Sona mung, Barishal local,
   BARI Mung-5/6/7/8, Binamoog-8, BU Mung-4) with CSISA 2016 yield and
   maturity ranges; traditional/improved filter.
3. **Planner** — area (decimal/bigha/acre/hectare) + variety + sowing date
   → seed needed (BBS 8–10 kg/acre), expected yield (CSISA variety range),
   BBS 2024-25 national-average comparison (444 kg/acre), maturity window
   and season check (kharif-I / kharif-II / 15–25 March best window).
   Sources are labelled and never averaged.
4. **Harvest log** — localStorage entries with validation (future dates
   rejected), summary, JSON export, strict import, typed-DELETE erase.
5. **Quiz** — 8 bilingual questions from the verified facts, best score
   persisted.
6. EN/বাংলা toggle persisted with Bengali digits; fully offline, zero
   network requests; responsive down to 390 px.

## Stack

Vanilla HTML/CSS/JS. `js/core.js` holds data + pure functions (no DOM),
`js/app.js` renders. No build step, no dependencies, no secrets.

## Prerequisites

Any modern browser. Node.js only for running the tests.

## Install / run

```sh
git clone https://github.com/fahad3235/mung-bd.git
cd mung-bd
# open index.html in a browser, or serve statically:
python3 -m http.server 8000
```

## Environment

None. No API keys, no env vars, no network calls.

## Testing

```sh
node tests/run-tests.js   # 49/49 unit tests (hand-verified values)
node tests/smoke.mjs      # 46/46 headless-Chromium checks @1280 + @390
```

See `TEST_RESULTS.md` for the recorded run.

## Deployment

GitHub Pages, `main` branch, root folder. Static files only.

## Sources (verified 2026-12-25)

- Banglapedia, "Mungbean" entry (types, pods, Barishal/Patuakhali, uses)
- BBS Yearbook of Agricultural Statistics 2025, Tables 1.8 & 2.1.1
  (2024-25: 138k t, 311k acres, 444 kg/acre; seed 8–10 kg/acre)
- CSISA 2016, *Easy to use methods to improve mungbean production in
  Bangladesh* (variety yield/maturity/disease table)
- Ahmed et al., PLOS Climate 2023 (APSIM sowing window 15–25 March)
- J. Sylhet Agril. Univ. 4(2) 2017 (20 March sowing trial)
- GAU Digital Herbarium of Crop Plants (names, uses)
- USDA FoodData Central SR Legacy FDC 174256 (dry-seed nutrition)

## Limitations

- Educational guide only — not agronomic or dietary advice. Confirm
  variety and sowing date with the local agriculture office (SAAO/DAE).
- CSISA variety yields are trial/typical ranges; BBS figures are national
  averages. The planner keeps them separate on purpose.
- BARI Mung-5 release year differs between sources (1997 vs 1999); the app
  says so instead of picking one silently.
- Log data lives only in the browser's localStorage.

## Status

PUBLISHED_AND_VERIFIED (see TEST_RESULTS.md and the factory ledger).
