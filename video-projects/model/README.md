# Ninety Plus picks model

Inspired by @danicrack18_'s "build a football model with Claude" thread (Dec 2026). Odds stay in chat and in these files, never on screen.

- `bash tools/model-data.sh` refreshes football-data.co.uk (E0 SP1 I1 D1, 2023/24 to now) + ESPN top-up of the latest results.
- `python3 tools/model.py backtest` -> backtest.txt
- `python3 tools/model.py espn <fixtures_odds.txt>` -> model vs market for a week (ESPN/DraftKings prices).

## What the backtest says (4,121 games, Nov 2023 - Dec 2026, average closing odds)
- The frequency model (last 10 home + last 10 away) is LESS accurate than the market on every market (Brier 3+ goals 0.251 vs 0.236; home win 0.226 vs 0.204). Blending it in makes the market worse. Same finding as Dani.
- Dani's rule (model above market = "value") loses: 3+ goals -2.5%, home win -18%, away win -15%, win-or-draw -9% to -10%.
- "Our style" (model >= 75%) hits a lot but still loses to the margin: home win or draw 79.7% hit, -4.3%; away win or draw 76.8% hit, -3.4%; 3+ goals 60.6% hit, -10.8%.
- CONSENSUS (market >= 70% AND model >= 70%) is the best shape for a public record:
  - home win or draw: 83.5% hit (1,705 picks), -3.4%
  - away win or draw: 84.5% hit (576 picks), about break-even (-0.0%) - the only shape that beat the margin
  - home win: 77.8% hit (117), -5.4%; 3+ goals: 75.5% hit (110), -4.3%
- Big model-vs-market gaps are noise (promoted clubs, small samples), not value.

## How we use it
1. Market price = the probability. Model = a second opinion from form.
2. Card legs and Pick of the Weekend come from CONSENSUS picks (both >= 70%), best first: away win or draw, home win or draw, then home win / 3+ goals.
3. Promoted clubs (Hull, Coventry, Ipswich this season) have under 10 games of history: treat their model numbers as weak.
4. Hit rate is what the record shows; it is not profit. No "value" or "edge" claims on screen.
