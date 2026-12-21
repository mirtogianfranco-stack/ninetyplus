"""Append ESPN results newer than the football-data files (no odds) as LEAGUE_9999_espn.csv."""
import csv, glob, json, os, sys, urllib.request, datetime as dt
sys.path.insert(0, os.path.dirname(__file__))
from model_names import fd, ESPN
D = os.path.join(os.path.dirname(__file__), '..', 'video-projects', 'model', 'data')
for L, lg in ESPN.items():
    last = None
    for p in glob.glob(os.path.join(D, f'{L}_2627.csv')):
        for r in csv.DictReader(open(p, encoding='utf-8-sig', errors='replace')):
            if r.get('FTHG'): last = max(last or dt.date.min, dt.datetime.strptime(r['Date'], '%d/%m/%Y').date())
    if not last: continue
    rows, d = [], last + dt.timedelta(days=1)
    while d <= dt.date.today():
        u = f'https://site.api.espn.com/apis/site/v2/sports/soccer/{lg}/scoreboard?dates={d:%Y%m%d}'
        for e in json.load(urllib.request.urlopen(u, timeout=30)).get('events', []):
            c = e['competitions'][0]
            if not c['status']['type'].get('completed'): continue
            s = {x['homeAway']: x for x in c['competitors']}
            t = dt.datetime.fromisoformat(e['date'].replace('Z', '+00:00'))
            rows.append({'Div': L, 'Date': f'{t:%d/%m/%Y}', 'HomeTeam': fd(s['home']['team']['displayName']),
                         'AwayTeam': fd(s['away']['team']['displayName']), 'FTHG': s['home']['score'], 'FTAG': s['away']['score']})
        d += dt.timedelta(days=1)
    out = os.path.join(D, f'{L}_9999_espn.csv')
    with open(out, 'w', newline='') as fh:
        w = csv.DictWriter(fh, fieldnames=['Div', 'Date', 'HomeTeam', 'AwayTeam', 'FTHG', 'FTAG']); w.writeheader(); w.writerows(rows)
    print(L, 'football-data to', last, '| ESPN top-up rows:', len(rows))
