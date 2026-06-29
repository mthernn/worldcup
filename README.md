# World Cup Knockout Probability Model

A static GitHub-ready website for modeling 2026 FIFA World Cup knockout-round matchups from updated FIFA World Ranking point totals.

## Files

- `index.html` — page structure and formal methodology
- `styles.css` — responsive visual design
- `script.js` — team data, formulas, calculator, charts, and generated tables

## Methodology

The model uses updated FIFA ranking points for the remaining 32 teams. For a knockout match between Team A and Team B:

```text
P(A wins) = 1/2 + (R_A - R_B) / [2(R_max - R_min)]
P(B wins) = 1/2 + (R_B - R_A) / [2(R_max - R_min)]
P(draw) = 0
```

For the current 32-team field:

```text
R_max = 1907.40
R_min = 1387.00
R_max - R_min = 520.40
2(R_max - R_min) = 1040.80
```

Therefore:

```text
P(A wins) = 1/2 + (R_A - R_B) / 1040.80
```

## GitHub Pages upload

1. Unzip this folder.
2. Upload all files to a GitHub repository.
3. In repository settings, enable GitHub Pages from the main branch.
4. Open the deployed URL.

## Editing matchups

The default Round of 32 bracket lives in `script.js` inside the `roundOf32` array. Update the pairings there as the tournament progresses.
