#!/usr/bin/env bash
# Refresh model data: football-data.co.uk seasons + fixtures, then top up recent results from ESPN.
set -e
cd "$(dirname "$0")/.."
D=video-projects/model/data; mkdir -p $D
for s in 2324 2425 2526 2627; do for L in E0 SP1 I1 D1; do
  [ "$s" != 2627 ] && [ -s $D/${L}_$s.csv ] && continue
  curl -sL -m 60 -o $D/${L}_$s.csv https://www.football-data.co.uk/mmz4281/$s/$L.csv
done; done
curl -sL -m 60 -o $D/fixtures.csv https://www.football-data.co.uk/fixtures.csv
python3 tools/model_topup.py
