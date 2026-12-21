#!/usr/bin/env python3
"""Ninety Plus picks model (Dani-style frequency model, tested honestly against the market).

Data: football-data.co.uk CSVs in video-projects/model/data/ (LEAGUE_SEASON.csv, fixtures.csv).
  bash: see tools/model-data.sh to (re)download.

Model probability for a game = how often the market came in across
  the home team's last N HOME games + the away team's last N AWAY games (default N=10, min 6 each).
Market probability = average closing price with the margin removed (proportional).

  python3 tools/model.py backtest            # every market x rule: picks, hit %, ROI at closing odds, Brier
  python3 tools/model.py rate H A LEAGUE     # model numbers for one game (LEAGUE = E0 SP1 I1 D1)
  python3 tools/model.py upcoming            # every game in fixtures.csv with odds: model vs market, edge

Odds never go on screen. They stay in chat and in these reports.
"""
import csv, glob, os, sys, collections, datetime as dt

DATA = os.path.join(os.path.dirname(__file__), '..', 'video-projects', 'model', 'data')
N, MIN = 10, 6
LEAGUES = ['E0', 'SP1', 'I1', 'D1']
NAME = {'E0': 'Premier League', 'SP1': 'LaLiga', 'I1': 'Serie A', 'D1': 'Bundesliga'}


def f(x):
    try:
        v = float(x)
        return v if v > 1.0 else None
    except (TypeError, ValueError):
        return None


def pick(row, *cols):
    for c in cols:
        v = f(row.get(c))
        if v:
            return v
    return None


def load(league):
    rows = []
    for p in sorted(glob.glob(os.path.join(DATA, f'{league}_*.csv'))):
        with open(p, encoding='utf-8-sig', errors='replace') as fh:
            for r in csv.DictReader(fh):
                if not r.get('HomeTeam') or r.get('FTHG') in (None, ''):
                    continue
                d = r['Date']
                fmt = '%d/%m/%Y' if len(d.split('/')[-1]) == 4 else '%d/%m/%y'
                r['_d'] = dt.datetime.strptime(d, fmt)
                r['_hg'], r['_ag'] = int(r['FTHG']), int(r['FTAG'])
                rows.append(r)
    seen, out = set(), []
    for r in sorted(rows, key=lambda r: r['_d']):
        k = (r['_d'].date(), r['HomeTeam'])
        if k not in seen:
            seen.add(k); out.append(r)
    return out


def outcomes(hg, ag):
    return {'over25': hg + ag >= 3, 'under25': hg + ag <= 2, 'home': hg > ag, 'away': ag > hg,
            'home_dc': hg >= ag, 'away_dc': ag >= hg, 'btts': hg > 0 and ag > 0}


MARKETS = ['over25', 'under25', 'home', 'away', 'home_dc', 'away_dc', 'btts']
LABEL = {'over25': '3+ goals', 'under25': '2 goals or fewer', 'home': 'home win', 'away': 'away win',
         'home_dc': 'home win or draw', 'away_dc': 'away win or draw', 'btts': 'both teams score'}


def market(row, closing=True):
    """Fair (margin-removed) probabilities and payable prices per market. None where no price."""
    c = 'C' if closing else ''
    H = pick(row, f'Avg{c}H', f'B365{c}H')
    D = pick(row, f'Avg{c}D', f'B365{c}D')
    A = pick(row, f'Avg{c}A', f'B365{c}A')
    O = pick(row, f'Avg{c}>2.5', f'B365{c}>2.5')
    U = pick(row, f'Avg{c}<2.5', f'B365{c}<2.5')
    fair, price = {}, {}
    if H and D and A:
        s = 1 / H + 1 / D + 1 / A
        ph, pd, pa = (1 / H) / s, (1 / D) / s, (1 / A) / s
        fair.update(home=ph, away=pa, home_dc=ph + pd, away_dc=pa + pd)
        # a double-chance price keeps the book's margin: combine the two raw implied probabilities
        price.update(home=H, away=A, home_dc=1 / (1 / H + 1 / D), away_dc=1 / (1 / A + 1 / D))
    if O and U:
        s = 1 / O + 1 / U
        fair.update(over25=(1 / O) / s, under25=(1 / U) / s)
        price.update(over25=O, under25=U)
    return fair, price


class Form:
    def __init__(self):
        self.home = collections.defaultdict(list)
        self.away = collections.defaultdict(list)

    def add(self, r):
        self.home[r['HomeTeam']].append(outcomes(r['_hg'], r['_ag']))
        self.away[r['AwayTeam']].append(outcomes(r['_hg'], r['_ag']))

    def model(self, h, a, n=N, mn=MIN):
        hh, aa = self.home[h][-n:], self.away[a][-n:]
        if len(hh) < mn or len(aa) < mn:
            return None
        out = {}
        for m in MARKETS:
            # flip home/away markets to the away team's view of its own away games
            am = {'home': 'home', 'away': 'away', 'home_dc': 'home_dc', 'away_dc': 'away_dc'}.get(m, m)
            out[m] = (sum(g[m] for g in hh) + sum(g[am] for g in aa)) / (len(hh) + len(aa))
        out['_n'] = (len(hh), len(aa))
        return out


def build(league):
    rows = load(league)
    form = Form()
    games = []
    for r in rows:
        mp = form.model(r['HomeTeam'], r['AwayTeam'])
        fair, price = market(r, closing=True)
        games.append((r, mp, fair, price, outcomes(r['_hg'], r['_ag'])))
        form.add(r)
    return games, form


def backtest():
    allg = []
    for L in LEAGUES:
        g, _ = build(L)
        allg += [(L,) + x for x in g if x[1]]
    print(f'Games with a model number and closing odds: {sum(1 for x in allg if x[3])}  '
          f'({allg[0][1]["_d"]:%d %b %Y} to {allg[-1][1]["_d"]:%d %b %Y})\n')
    print('BRIER (lower is better), model vs market, all games')
    for m in ['over25', 'home', 'away', 'home_dc']:
        xs = [x for x in allg if m in x[3]]
        bm = sum((x[2][m] - x[5][m]) ** 2 for x in xs) / len(xs)
        bk = sum((x[3][m] - x[5][m]) ** 2 for x in xs) / len(xs)
        print(f'  {LABEL[m]:18} model {bm:.4f}   market {bk:.4f}   n={len(xs)}')
    print('\nRULES  (ROI = profit per 1 unit staked at average closing odds)')
    print(f'  {"market":18} {"rule":24} {"picks":>6} {"hit%":>6} {"mkt%":>6} {"ROI":>7}')
    res = []
    for m in ['over25', 'under25', 'home', 'away', 'home_dc', 'away_dc']:
        for name, cond in [
            ('edge > 0 (Dani)', lambda mp, fp: mp > fp),
            ('edge > 5 pts', lambda mp, fp: mp - fp > 0.05),
            ('edge > 10 pts', lambda mp, fp: mp - fp > 0.10),
            ('model >= 75% (our style)', lambda mp, fp: mp >= 0.75),
            ('model >= 75% AND edge>0', lambda mp, fp: mp >= 0.75 and mp > fp),
        ]:
            xs = [x for x in allg if m in x[3] and cond(x[2][m], x[3][m])]
            if len(xs) < 30:
                continue
            hit = sum(x[5][m] for x in xs) / len(xs)
            mk = sum(x[3][m] for x in xs) / len(xs)
            roi = sum((x[4][m] - 1) if x[5][m] else -1 for x in xs) / len(xs)
            res.append((m, name, len(xs), hit, mk, roi))
            print(f'  {LABEL[m]:18} {name:24} {len(xs):6} {hit*100:6.1f} {mk*100:6.1f} {roi*100:+7.1f}%')
    # BTTS has no odds in these files: hit rate against the base rate only
    xs = [x for x in allg]
    base = sum(x[5]['btts'] for x in xs) / len(xs)
    hi = [x for x in xs if x[2]['btts'] >= 0.7]
    if hi:
        print(f'\n  both teams score: base rate {base*100:.1f}%; when model >= 70%: '
              f'{sum(x[5]["btts"] for x in hi)/len(hi)*100:.1f}% of {len(hi)} (no odds in the data, no ROI)')
    return res


def rate(h, a, L):
    _, form = build(L)
    return form.model(h, a)


def upcoming():
    path = os.path.join(DATA, 'fixtures.csv')
    with open(path, encoding='utf-8-sig', errors='replace') as fh:
        fx = [r for r in csv.DictReader(fh) if r.get('Div') in LEAGUES]
    forms = {L: build(L)[1] for L in sorted({r['Div'] for r in fx})}
    print(f'{"date":10} {"lg":3} {"game":34} {"market":18} {"model":>6} {"mkt":>6} {"edge":>6} {"price":>6}')
    out = []
    for r in fx:
        mp = forms[r['Div']].model(r['HomeTeam'], r['AwayTeam'])
        if not mp:
            continue
        fair, price = market(r, closing=False)
        for m in ['over25', 'under25', 'home', 'away', 'home_dc', 'away_dc']:
            if m not in fair:
                continue
            e = mp[m] - fair[m]
            out.append((r, m, mp[m], fair[m], e, price[m]))
    out.sort(key=lambda x: -x[4])
    for r, m, p, q, e, pr in out:
        if e > 0.05 and p >= 0.6:
            print(f'{r["Date"]:10} {r["Div"]:3} {r["HomeTeam"][:15]+" v "+r["AwayTeam"][:15]:34} {LABEL[m]:18} '
                  f'{p*100:5.0f}% {q*100:5.0f}% {e*100:+5.0f} {pr:6.2f}')
    return out


def american(x):
    try:
        v = float(str(x).replace('+', ''))
    except ValueError:
        return None
    return 1 + (v / 100 if v > 0 else 100 / -v)


def espn(path):
    """Model vs market for fixtures in an ESPN odds file: lg|when|home|away|ml_h|draw|ml_a|ou_line|over|under"""
    sys.path.insert(0, os.path.dirname(__file__))
    from model_names import fd, ESPN
    inv = {v: k for k, v in ESPN.items()}
    forms = {}
    rows = []
    for line in open(path):
        p = line.rstrip('\n').split('|')
        if len(p) < 10: continue
        L = inv[p[0]]
        if L not in forms: forms[L] = build(L)[1]
        h, a = fd(p[2]), fd(p[3])
        mp = forms[L].model(h, a)
        H, Dr, A = american(p[4]), american(p[5]), american(p[6])
        fair, price = {}, {}
        if H and Dr and A:
            s = 1 / H + 1 / Dr + 1 / A
            fair.update(home=1 / H / s, away=1 / A / s, home_dc=(1 / H + 1 / Dr) / s, away_dc=(1 / A + 1 / Dr) / s)
            price.update(home=H, away=A, home_dc=1 / (1 / H + 1 / Dr), away_dc=1 / (1 / A + 1 / Dr))
        O, U = american(p[8]), american(p[9])
        if p[7] == '2.5' and O and U:
            s = 1 / O + 1 / U
            fair.update(over25=1 / O / s, under25=1 / U / s); price.update(over25=O, under25=U)
        rows.append((p[1], p[0], p[2], p[3], mp, fair, price))
    return rows


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'backtest'
    if cmd == 'backtest':
        backtest()
    elif cmd == 'rate':
        mp = rate(sys.argv[2], sys.argv[3], sys.argv[4])
        print({k: (round(v * 100) if isinstance(v, float) else v) for k, v in (mp or {}).items()})
    elif cmd == 'upcoming':
        upcoming()
    elif cmd == 'espn':
        for when, lg, h, a, mp, fair, price in espn(sys.argv[2]):
            print(f'{when:20} {h[:18]} v {a[:18]}')
            if not mp:
                print('   (not enough games for the model)'); continue
            for m in ['home', 'home_dc', 'away_dc', 'away', 'over25', 'under25', 'btts']:
                q = fair.get(m)
                tag = ''
                if q is not None and mp[m] >= 0.70 and q >= 0.70: tag = '  << CONSENSUS'
                print(f'   {LABEL[m]:18} model {mp[m]*100:4.0f}%  market ' + (f'{q*100:4.0f}%  edge {(mp[m]-q)*100:+4.0f}  dec {price[m]:.2f}' if q is not None else '   --') + tag)
